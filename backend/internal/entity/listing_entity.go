package entity

type Listing struct {
	DpId            int64      `bson:"dp_id" json:"dp_id"`
	Address         string     `bson:"address" json:"address"`
	BathroomCount   int        `bson:"bathroom_count" json:"bathroom_count"`
	BedroomCount    int        `bson:"bedroom_count" json:"bedroom_count"`
	BuildingSize    int        `bson:"building_size" json:"building_size"`
	CarCount        int        `bson:"car_count" json:"car_count"`
	CityId          int        `bson:"city_id" json:"city_id"`
	Coordinate      Coordinate `bson:"coordinate" json:"coordinate"`
	Description     string     `bson:"description" json:"description"`
	ElectricalPower int        `bson:"electrical_power" json:"electrical_power"`
	Facing          string     `bson:"facing" json:"facing"`
	FloorCount      int        `bson:"floor_count" json:"floor_count"`
	ListingForRent  bool       `bson:"listing_for_rent" json:"listing_for_rent"`
	ListingForSale  bool       `bson:"listing_for_sale" json:"listing_for_sale"`
	LotSize         int        `bson:"lot_size" json:"lot_size"`
	Ownership       string     `bson:"ownership" json:"ownership"`
	PictureURLs     []string   `bson:"picture_urls" json:"picture_urls"`
	Price           int        `bson:"price" json:"price"`
	PropertyType    string     `bson:"property_type" json:"property_type"`
	RentPrice       int        `bson:"rent_price" json:"rent_price"`
}

type CompactListing struct {
	DpId       int64      `bson:"dp_id" json:"dp_id"`
	Price      int        `bson:"price" json:"price"`
	Coordinate Coordinate `bson:"coordinate" json:"coordinate"`
}

type Coordinate struct {
	Type        string    `bson:"type" json:"type"`
	Coordinates []float64 `bson:"coordinates" json:"coordinates"`
}
