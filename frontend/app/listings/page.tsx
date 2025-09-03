"use client";

import {
  Box,
  Toolbar,
  Divider,
  Typography,
  Select,
  InputBase,
  MenuItem,
  Grid,
  Card,
  CardActionArea,
  CardContent,
} from "@mui/material";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import InfiniteScroll from "react-infinite-scroll-component";

import { standartPrice } from "../_utils";
import { LISTING_SPECS } from "./constants";
import {
  useActiveId,
  useBoundingBox,
  useLayoutType,
  useListingData,
} from "../_hooks";
import { useGetListingList } from "../_queries";

const Page = () => {
  const [sort] = useState("req");
  const { layout } = useLayoutType();
  const { setActiveId } = useActiveId();
  const { boundingBox } = useBoundingBox();
  const { result, setResult } = useListingData();
  const { getListingList } = useGetListingList();

  const onFetchListings = async () => {
    if (!boundingBox || !result) return;

    const params = new URLSearchParams(boundingBox);
    params.set("last_id", result.paging.last_id.toString());

    const res = await getListingList(params);
    setResult((prev) => ({
      data: [...(prev?.data || []), ...res.data],
      paging: res.paging,
    }));
  };

  return (
    <>
      <Box
        top={0}
        zIndex={1}
        bgcolor="grey.50"
        position={layout === "map" ? "static" : "sticky"}
      >
        <Toolbar sx={{ height: 64 }} />
        <Divider />
        <Box
          px={3}
          py={2}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography fontWeight={600}>
            {result?.paging.total_item} Homes
          </Typography>
          <Box pt={0.5} display="flex" alignItems="center">
            <Typography pb={0.5} mr={0.25} fontWeight={600}>
              Sort:
            </Typography>
            <Select size="small" value={sort} input={<InputBase />}>
              <MenuItem value="req">Recomendation</MenuItem>
            </Select>
          </Box>
        </Box>
        <Divider />
      </Box>
      <Box id="listing-list-anchor" />
      <InfiniteScroll
        next={onFetchListings}
        scrollableTarget="list"
        dataLength={result?.data.length || 0}
        hasMore={result?.paging.has_more || false}
        endMessage={
          <Typography pb={2} width="100%" textAlign="center">
            Yay! You have seen it all
          </Typography>
        }
        loader={
          <Typography pb={2} width="100%" textAlign="center">
            Loading...
          </Typography>
        }
      >
        <Grid
          p={2}
          mx="auto"
          container
          spacing={2}
          bgcolor="transparent"
          justifyContent="center"
        >
          {result?.data.map((listing, id) => (
            <Grid key={id} size={{ xs: "auto" }} position="relative">
              <Card variant="outlined" sx={{ maxWidth: 300 }}>
                <Box width={300} height={200} position="relative">
                  <Image
                    fill
                    priority
                    sizes="100%"
                    src={listing.picture_urls[0]}
                    alt={listing.picture_urls[0]}
                  />
                </Box>
                <CardActionArea
                  LinkComponent={Link}
                  onClick={() =>
                    layout !== "grid"
                      ? setActiveId(BigInt(listing.dp_id))
                      : null
                  }
                  {...(layout === "grid"
                    ? { href: `/listings/${listing.dp_id}` }
                    : {})}
                >
                  <CardContent>
                    <Typography
                      variant="text-lg"
                      fontWeight={600}
                      color="primary"
                    >
                      {standartPrice(listing.price)}
                    </Typography>
                    <Grid container columnSpacing={1} wrap="nowrap">
                      {LISTING_SPECS.map((spec, id) =>
                        spec.name in listing ? (
                          <Grid
                            key={id}
                            display="flex"
                            alignItems="center"
                            whiteSpace="nowrap"
                          >
                            <spec.icon
                              sx={{ color: "grey.500", fontSize: 12 }}
                            />
                            <Typography ml={1} noWrap variant="text-xs">
                              {
                                listing[
                                  spec.name as keyof typeof listing
                                ] as string
                              }{" "}
                              {spec.suffix}
                            </Typography>
                          </Grid>
                        ) : null
                      )}
                    </Grid>
                    <Typography
                      color="grey.500"
                      lineHeight="24px"
                      variant="text-xs"
                      overflow="hidden"
                      whiteSpace="nowrap"
                      textOverflow="ellipsis"
                    >
                      {listing?.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </InfiniteScroll>
    </>
  );
};

export default Page;
