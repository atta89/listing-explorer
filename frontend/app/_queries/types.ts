export type Error = { Error: string };

export type WebResponse<T> = {
  data: T;
  paging: PageMetaData;
};

export type PageMetaData = {
  size: number;
  total_item: number;
  last_id: number;
  has_more: boolean;
};

export type Coordinate = {
  type: string;
  coordinates: number[];
};

export type ListingResponse = {
  dp_id: number;
  address: string;
  bathroom_count: number;
  bedroom_count: number;
  building_size: number;
  car_count: number;
  city_id: number;
  coordinate: Coordinate;
  description: string;
  electrical_power: number;
  facing: string;
  floor_count: number;
  listing_for_rent: boolean;
  listing_for_sale: boolean;
  lot_size: number;
  ownership: string;
  picture_urls: string[];
  price: number;
  property_type: string;
  rent_price: number;
};

export type CompactListingResponse = {
  dp_id: number;
  price: number;
  coordinate: Coordinate;
};
