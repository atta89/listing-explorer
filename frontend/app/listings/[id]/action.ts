import { ListingResponse, WebResponse } from "@/app/_queries";

const API_URL = process.env.API_URL;

export async function getListingById(id: string) {
  const listing = await fetch(`${API_URL}/listings/${id}`);
  return (await listing.json()) as WebResponse<ListingResponse>;
}
