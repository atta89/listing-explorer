package repository

import (
	"buscar/internal/entity"
	"context"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

type ListingRepository struct {
	db *mongo.Database
}

func NewListingRepository(db *mongo.Database) *ListingRepository {
	return &ListingRepository{db}
}

func (r *ListingRepository) GetCollection() string {
	return "listings"
}

func (r *ListingRepository) Search(ctx context.Context, filter bson.M, limit int64) ([]entity.CompactListing, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	options := options.Find().SetProjection(bson.M{"dp_id": 1, "price": 1, "coordinate": 1}).SetLimit(limit).SetSort(bson.M{"dp_id": -1})
	cur, err := r.db.Collection(r.GetCollection()).Find(ctx, filter, options)
	if err != nil {
		return nil, err
	}
	defer cur.Close(ctx)

	var listings []entity.CompactListing
	if err := cur.All(ctx, &listings); err != nil {
		return nil, err
	}
	return listings, nil
}

func (r *ListingRepository) List(ctx context.Context, filter bson.M, limit int64) ([]entity.Listing, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	options := options.Find().SetSort(bson.M{"dp_id": -1}).SetLimit(limit)
	cur, err := r.db.Collection(r.GetCollection()).Find(ctx, filter, options)
	if err != nil {
		return nil, err
	}
	defer cur.Close(ctx)

	var listings []entity.Listing
	if err := cur.All(ctx, &listings); err != nil {
		return nil, err
	}
	return listings, nil
}

func (r *ListingRepository) FindByDpId(ctx context.Context, dpId int64) (entity.Listing, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	var listing entity.Listing
	if err := r.db.Collection(r.GetCollection()).FindOne(ctx, bson.M{"dp_id": dpId}).Decode(&listing); err != nil {
		return entity.Listing{}, err
	}
	return listing, nil
}

func (r *ListingRepository) Count(ctx context.Context, filter bson.M) (int64, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	return r.db.Collection(r.GetCollection()).CountDocuments(ctx, filter)
}
