package util

import (
	"buscar/internal/model"
	"fmt"
	"math"
)

type ListingUtil struct{}

func NewListingUtil() *ListingUtil {
	return &ListingUtil{}
}

func (u *ListingUtil) TileKey(z, sx, sy int) string {
	return fmt.Sprintf("tile:%d:%d:%d", z, sx, sy)
}

func (u *ListingUtil) LatLngToTile(lat, lng float64, z int) (x, y int) {
	n := math.Pow(2, float64(z))
	x = int((lng + 180.0) / 360.0 * n)
	y = int((1 - math.Log(math.Tan(u.DegToRad(lat))+1/math.Cos(u.DegToRad(lat)))/math.Pi) / 2 * n)
	return
}

func (u *ListingUtil) TileToBBox(x, y, z int) (minLat, minLng, maxLat, maxLng float64) {
	n := math.Pow(2, float64(z))
	minLng = float64(x)/n*360.0 - 180.0
	maxLng = float64(x+1)/n*360.0 - 180.0
	minLat = u.RadToDeg(math.Atan(math.Sinh(math.Pi * (1 - 2*float64(y+1)/n))))
	maxLat = u.RadToDeg(math.Atan(math.Sinh(math.Pi * (1 - 2*float64(y)/n))))
	return
}

func (u *ListingUtil) DegToRad(d float64) float64 { return d * math.Pi / 180 }

func (u *ListingUtil) RadToDeg(r float64) float64 { return r * 180 / math.Pi }

func (u *ListingUtil) GetDefaultBox() model.BoundingBox {
	return model.BoundingBox{
		Minlat: -6.349421,
		Minlng: 106.689548,
		Maxlat: -6.059989,
		Maxlng: 106.9697,
		Zoom:   12,
	}
}

func (u *ListingUtil) IsInsideBBox(lat, lng, minlat, minlng, maxlat, maxlng float64) bool {
	return lat >= minlat && lat <= maxlat && lng >= minlng && lng <= maxlng
}

func (u *ListingUtil) IsTileInsideBBox(x, y, z int, minlat, minlng, maxlat, maxlng float64) bool {
	minLat, minLng, maxLat, maxLng := u.TileToBBox(x, y, z)
	return u.IsInsideBBox(minLat, minLng, minlat, minlng, maxlat, maxlng) && u.IsInsideBBox(maxLat, maxLng, minlat, minlng, maxlat, maxlng)
}
