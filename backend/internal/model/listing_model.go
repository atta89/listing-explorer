package model

type ListingRequest struct {
	Minlat float64 `json:"min_lat"`
	Minlng float64 `json:"min_lng"`
	Maxlat float64 `json:"max_lat"`
	Maxlng float64 `json:"max_lng"`
	Zoom   int     `json:"zoom"`
	Limit  int     `json:"limit"`
	LastId int64   `json:"last_id"`
}

type ListingResponse struct {
	DpId            int64      `json:"dp_id,string"`
	Address         string     `json:"address"`
	BathroomCount   int        `json:"bathroom_count"`
	BedroomCount    int        `json:"bedroom_count"`
	BuildingSize    int        `json:"building_size"`
	CarCount        int        `json:"car_count"`
	CityId          int        `json:"city_id"`
	Coordinate      Coordinate `json:"coordinate"`
	Description     string     `json:"description"`
	ElectricalPower int        `json:"electrical_power"`
	Facing          string     `json:"facing"`
	FloorCount      int        `json:"floor_count"`
	ListingForRent  bool       `json:"listing_for_rent"`
	ListingForSale  bool       `json:"listing_for_sale"`
	LotSize         int        `json:"lot_size"`
	Ownership       string     `json:"ownership"`
	PictureURLs     []string   `json:"picture_urls"`
	Price           int        `json:"price"`
	PropertyType    string     `json:"property_type"`
	RentPrice       int        `json:"rent_price"`
}

type CompactListingResponse struct {
	DpId       int64      `json:"dp_id,string"`
	Price      int        `json:"price"`
	Coordinate Coordinate `json:"coordinate"`
}

type Coordinate struct {
	Type        string    `json:"type"`
	Coordinates []float64 `json:"coordinates"`
}

type BoundingBox struct {
	Minlat float64 `json:"minlat"`
	Minlng float64 `json:"minlng"`
	Maxlat float64 `json:"maxlat"`
	Maxlng float64 `json:"maxlng"`
	Zoom   int     `json:"zoom"`
}
