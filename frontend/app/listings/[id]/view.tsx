"use client";

import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Toolbar,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import Image from "next/image";

import { ListingResponse } from "@/app/_queries";
import { standartPrice } from "@/app/_utils";
import { LISTING_SPECS, DETAIL_LISTING_SPECS } from "../constants";

const View = ({ data }: { data: ListingResponse }) => {
  const [price, setPrice] = useState<string>();

  useEffect(() => {
    setPrice(standartPrice(data.price));
  }, [data]);

  return (
    <>
      <Box top={0} zIndex={1} bgcolor="grey.50" position="sticky">
        <Toolbar sx={{ height: 64 }} />
        <Divider />
      </Box>
      <Container sx={{ p: 0 }}>
        <Box
          m="auto"
          height={360}
          position="relative"
          width={{ xs: "100%", sm: 360 }}
        >
          <Image
            fill
            priority
            sizes="100%"
            alt={data?.picture_urls[0] || ""}
            src={data?.picture_urls[0] || "/placeholder.svg"}
          />
        </Box>
        <Box overflow="auto" height="calc(100% - 260px)">
          <Box id="listing-detail-anchor" />
          <Box p={2} gap={1.5} display="flex" flexDirection="column">
            <Typography variant="text-3xl" fontWeight={600}>
              {price}
            </Typography>
            <Divider />
            <Grid container columnSpacing={1.5} wrap="nowrap">
              {data
                ? LISTING_SPECS.map((spec, id) =>
                    !!data[spec.name as keyof typeof data] ? (
                      <Grid
                        key={id}
                        display="flex"
                        alignItems="center"
                        whiteSpace="nowrap"
                      >
                        <spec.icon
                          sx={{ color: "grey.500" }}
                          fontSize="small"
                        />
                        <Typography ml={0.5} variant="text-base">
                          {data[spec.name as keyof typeof data] as string}{" "}
                          {spec.suffix}
                        </Typography>
                      </Grid>
                    ) : null
                  )
                : null}
            </Grid>
            <Divider />
            <Grid container spacing={1.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography fontWeight={600}>Detail Properti</Typography>
                <Table>
                  <TableBody>
                    {data
                      ? DETAIL_LISTING_SPECS.map((spec, index) =>
                          spec.name in data ? (
                            <TableRow
                              key={index}
                              sx={{
                                td: {
                                  px: 0,
                                  py: 0.5,
                                  border: 0,
                                  verticalAlign: "top",
                                },
                              }}
                            >
                              <TableCell width={120}>{spec.label}</TableCell>
                              <TableCell>
                                :{" "}
                                {data[spec.name as keyof typeof data] as string}
                              </TableCell>
                            </TableRow>
                          ) : null
                        )
                      : null}
                  </TableBody>
                </Table>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography fontWeight={600}>Deskripsi</Typography>
                <Typography
                  py={0.5}
                  whiteSpace="pre-wrap"
                  overflow="hidden"
                  variant="text-sm"
                >
                  {data?.description}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
      <AppBar position="sticky" color="default" sx={{ bottom: 0 }}>
        <Toolbar sx={{ justifyContent: "center" }}>
          <Button variant="contained" sx={{ flexGrow: { xs: 1, md: 0 } }}>
            Hubungi Penjual
          </Button>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default View;
