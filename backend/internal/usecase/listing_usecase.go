package usecase

import (
	"buscar/internal/model"
	"buscar/internal/model/converter"
	"buscar/internal/repository"
	"buscar/internal/util"
	"context"
	"encoding/json"
	"fmt"
	"time"

	"github.com/redis/go-redis/v9"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ListingUsecase struct {
	ListingRepository *repository.ListingRepository
	ListingUtil       *util.ListingUtil
	Redis             *redis.Client
	TTL               time.Duration
}

func NewListingUsecase(listingRepository *repository.ListingRepository, listingUtil *util.ListingUtil, redis *redis.Client, ttl time.Duration) *ListingUsecase {
	return &ListingUsecase{
		ListingRepository: listingRepository,
		ListingUtil:       listingUtil,
		Redis:             redis,
		TTL:               ttl,
	}
}

func (c *ListingUsecase) Search(ctx context.Context, request model.ListingRequest) ([]model.CompactListingResponse, int64, error) {
	minLat := request.Minlat
	maxLat := request.Maxlat
	minLng := request.Minlng
	maxLng := request.Maxlng
	zoom := request.Zoom
	limit := request.Limit

	bbox := bson.A{bson.A{minLng, minLat}, bson.A{maxLng, maxLat}}
	filter := bson.M{"coordinate": bson.M{"$geoWithin": bson.M{"$box": bbox}}}
	total, err := c.ListingRepository.Count(ctx, filter)
	if err != nil {
		return nil, 0, err
	}

	minTX, minTY := c.ListingUtil.LatLngToTile(maxLat, minLng, zoom)
	maxTX, maxTY := c.ListingUtil.LatLngToTile(minLat, maxLng, zoom)
	if minTX > maxTX {
		minTX, maxTX = maxTX, minTX
	}
	if minTY > maxTY {
		minTY, maxTY = maxTY, minTY
	}

	keys := []string{}
	tiles := []struct{ TX, TY int }{}
	for tx := minTX; tx <= maxTX; tx++ {
		for ty := minTY; ty <= maxTY; ty++ {
			keys = append(keys, c.ListingUtil.TileKey(zoom, tx, ty))
			tiles = append(tiles, struct{ TX, TY int }{TX: tx, TY: ty})
		}
	}

	cached, err := c.Redis.MGet(ctx, keys...).Result()
	if err != nil {
		return nil, 0, err
	}

	results := []model.CompactListingResponse{}
	missing := []struct{ TX, TY int }{}

	for i, v := range cached {
		in := c.ListingUtil.IsTileInsideBBox(tiles[i].TX, tiles[i].TY, zoom, minLat, minLng, maxLat, maxLng)
		if v != nil && in {
			var pts []model.CompactListingResponse
			_ = json.Unmarshal([]byte(fmt.Sprintf("%v", v)), &pts)
			results = append(results, pts...)
		} else {
			missing = append(missing, tiles[i])
		}
	}

	if len(missing) > 0 {
		or := bson.A{}
		for _, t := range missing {
			minLat, minLng, maxLat, maxLng := c.ListingUtil.TileToBBox(t.TX, t.TY, zoom)
			box := bson.A{bson.A{minLng, minLat}, bson.A{maxLng, maxLat}}
			or = append(or, bson.M{"coordinate": bson.M{"$geoWithin": bson.M{"$box": box}}})
		}
		filter := bson.M{"$and": bson.A{bson.M{"coordinate": bson.M{"$geoWithin": bson.M{"$box": bbox}}}, bson.M{"$or": or}}}
		limit -= len(results)
		docs, err := c.ListingRepository.Search(ctx, filter, int64(limit))
		if err != nil {
			return nil, 0, err
		}
		// group & cache
		grouped := map[string][]model.CompactListingResponse{}
		for _, d := range docs {
			lon := d.Coordinate.Coordinates[0]
			lat := d.Coordinate.Coordinates[1]
			results = append(results, converter.CompactListingToResponse(d))
			tx, ty := c.ListingUtil.LatLngToTile(lat, lon, zoom)
			if c.ListingUtil.IsTileInsideBBox(tx, ty, zoom, minLat, minLng, maxLat, maxLng) {
				key := c.ListingUtil.TileKey(zoom, tx, ty)
				grouped[key] = append(grouped[key], converter.CompactListingToResponse(d))
			}
		}
		for k, pts := range grouped {
			b, _ := json.Marshal(pts)
			_ = c.Redis.Set(ctx, k, string(b), c.TTL)
		}
	}

	return results, total, nil
}

func (c *ListingUsecase) List(ctx context.Context, request model.ListingRequest) ([]model.ListingResponse, int64, *int64, *bool, error) {
	minLat := request.Minlat
	maxLat := request.Maxlat
	minLng := request.Minlng
	maxLng := request.Maxlng
	limit := request.Limit
	lastId := request.LastId

	bbox := bson.A{bson.A{minLng, minLat}, bson.A{maxLng, maxLat}}
	filter := bson.M{"coordinate": bson.M{"$geoWithin": bson.M{"$box": bbox}}}

	total, err := c.ListingRepository.Count(ctx, filter)
	if err != nil {
		return nil, 0, nil, nil, err
	}

	if lastId != 0 {
		filter["dp_id"] = bson.M{"$lt": lastId}
	}
	listings, err := c.ListingRepository.List(ctx, filter, int64(limit))
	if err != nil {
		return nil, 0, nil, nil, err
	}

	if len(listings) == 0 {
		return nil, 0, nil, nil, nil
	}

	lastID := &listings[len(listings)-1].DpId
	filter["dp_id"] = bson.M{"$lt": lastID}
	count, err := c.ListingRepository.Count(ctx, filter)
	if err != nil {
		return nil, 0, nil, nil, err
	}
	hasMore := count > 0
	if !hasMore {
		lastID = nil
	}

	result := []model.ListingResponse{}
	for _, l := range listings {
		result = append(result, converter.ListingToResponse(l))
	}
	return result, total, lastID, &hasMore, nil
}

func (c *ListingUsecase) FindById(ctx context.Context, id int64) (model.ListingResponse, error) {
	listing, err := c.ListingRepository.FindByDpId(ctx, id)
	if err != nil {
		return model.ListingResponse{}, err
	}
	return converter.ListingToResponse(listing), nil
}
