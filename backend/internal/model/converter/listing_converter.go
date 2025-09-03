package converter

import (
	"buscar/internal/entity"
	"buscar/internal/model"
)

func ListingToResponse(listing entity.Listing) model.ListingResponse {
	return model.ListingResponse{
		DpId:            listing.DpId,
		Address:         listing.Address,
		BathroomCount:   listing.BathroomCount,
		BedroomCount:    listing.BedroomCount,
		BuildingSize:    listing.BuildingSize,
		CarCount:        listing.CarCount,
		CityId:          listing.CityId,
		Coordinate:      CoordinateToResponse(listing.Coordinate),
		Description:     listing.Description,
		ElectricalPower: listing.ElectricalPower,
		Facing:          listing.Facing,
		FloorCount:      listing.FloorCount,
		ListingForRent:  listing.ListingForRent,
		ListingForSale:  listing.ListingForSale,
		LotSize:         listing.LotSize,
		Ownership:       listing.Ownership,
		PictureURLs:     listing.PictureURLs,
		Price:           listing.Price,
		PropertyType:    listing.PropertyType,
	}
}

func CompactListingToResponse(listing entity.CompactListing) model.CompactListingResponse {
	return model.CompactListingResponse{
		DpId:       listing.DpId,
		Price:      listing.Price,
		Coordinate: CoordinateToResponse(listing.Coordinate),
	}
}

func CoordinateToResponse(coordinate entity.Coordinate) model.Coordinate {
	return model.Coordinate{
		Type:        coordinate.Type,
		Coordinates: coordinate.Coordinates,
	}
}
