import {
  AreaChartRounded,
  Bathtub,
  Bed,
  DescriptionRounded,
  HomeRounded,
} from "@mui/icons-material";

export const DEFAULT_MAP_ZOOM = 11;

export const DEFAULT_MAP_CENTER = {
  lat: -6.175403,
  lng: 106.824584,
};

export const LISTING_SPECS = [
  {
    icon: Bed,
    name: "bedroom_count",
    suffix: "KT",
  },
  {
    icon: Bathtub,
    name: "bathroom_count",
    suffix: "KM",
  },
  {
    icon: HomeRounded,
    name: "building_size",
    suffix: "m2",
  },
  {
    icon: AreaChartRounded,
    name: "lot_size",
    suffix: "m2",
  },
  {
    icon: DescriptionRounded,
    name: "ownership",
  },
];

export const DETAIL_LISTING_SPECS = [
  {
    name: "address",
    label: "Alamat",
  },
  {
    name: "city_id",
    label: "Kota",
  },
  {
    name: "facing",
    label: "Hadap",
  },
  {
    name: "electrical_power",
    label: "Listrik",
  },
  {
    name: "car_count",
    label: "Kapasitas Mobil",
  },
];
