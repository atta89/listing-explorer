"use client";

import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Fab,
  Grid,
  styled,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  GridViewRounded,
  LaunchRounded,
  MapRounded,
} from "@mui/icons-material";
import Map, { MapRef, Marker } from "react-map-gl/mapbox";
import Image from "next/image";
import "mapbox-gl/dist/mapbox-gl.css";

import { Topbar } from "../_components";
import {
  LayoutType,
  useActiveId,
  useBoundingBox,
  useLayoutType,
  useListingData,
} from "../_hooks";
import {
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
  DETAIL_LISTING_SPECS,
  LISTING_SPECS,
} from "./constants";
import {
  CompactListingResponse,
  useGetListingById,
  useGetListingList,
  useGetListings,
} from "../_queries";
import { compactPrice, standartPrice } from "../_utils";
import DrawerEdge from "./drawerEdge";
import { useParams } from "next/navigation";

const MapContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "layout" && prop !== "openDetail",
})<{
  layout?: LayoutType;
  openDetail?: boolean;
}>(({ theme }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  width: "100%",
  height: "100%",
  position: "absolute",
  variants: [
    {
      props: ({ layout }) => layout === "split",
      style: {
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        width: "50%",
        marginLeft: "50%",
        [theme.breakpoints.down("md")]: {
          width: "100%",
          marginLeft: 0,
        },
      },
    },
    {
      props: ({ layout }) => layout === "grid",
      style: {
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: "100%",
      },
    },
    {
      props: ({ openDetail }) => openDetail,
      style: {
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        width: "calc(100% - 400px)",
        marginLeft: 400,
        [theme.breakpoints.down("md")]: {
          width: "100%",
          marginLeft: 0,
        },
      },
    },
  ],
}));

const GridContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "layout" && prop !== "openDetail",
})<{
  layout?: LayoutType;
  openDetail?: boolean;
}>(({ theme }) => {
  return {
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    zIndex: 10,
    width: "50%",
    height: "100%",
    overflow: "auto",
    marginLeft: "-50%",
    position: "absolute",
    backgroundColor: theme.palette.grey[50],
    variants: [
      {
        props: ({ layout, openDetail }) => layout === "split" && !openDetail,
        style: {
          transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
          [theme.breakpoints.down("md")]: {
            width: "100%",
            marginLeft: 0,
          },
        },
      },
      {
        props: ({ layout }) => layout === "grid",
        style: {
          transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          width: "100%",
          marginLeft: 0,
        },
      },
    ],
  };
});

const DetailContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open?: boolean }>(({ theme }) => {
  return {
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    width: 400,
    height: "100%",
    marginLeft: "-400px",
    position: "absolute",
    boxShadow: theme.shadows[2],
    zIndex: theme.zIndex.drawer,
    backgroundColor: theme.palette.grey[50],
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
          [theme.breakpoints.down("sm")]: {
            width: "calc(100% - 32px)",
            maxWidth: 400,
            marginLeft: 0,
          },
        },
      },
    ],
  };
});

const LayoutView = ({ children }: PropsWithChildren) => {
  const theme = useTheme();
  const mapRef = useRef<MapRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [hoverId, setHoverId] = useState<bigint | null>(null);
  const [pin, setPin] = useState<CompactListingResponse[]>();
  const { id } = useParams();
  const { layout, setLayout } = useLayoutType();
  const { activeId, setActiveId } = useActiveId();
  const { setBoundingBox } = useBoundingBox();
  const { setResult } = useListingData();
  const { getListings } = useGetListings();
  const { getListingList } = useGetListingList();
  const { data, getListingById } = useGetListingById();

  const API_KEY = process.env.NEXT_PUBLIC_MAPBOX_API_KEY as string;

  const handleCenter = () => {
    if (isMobile) {
      setLayout("map");
      setActiveId(null);
    }

    if (mapRef.current && data) {
      mapRef.current.getMap().flyTo({
        center: [
          data?.data.coordinate.coordinates[0],
          data?.data.coordinate.coordinates[1],
        ],
      });
    }
  };

  const scrollToTop = (selector: string) => {
    const anchor = document.querySelector(selector);
    if (anchor) anchor.scrollIntoView({ block: "center" });
  };

  const onFetchListings = useCallback(async () => {
    if (mapRef.current) {
      const zoom = mapRef.current.getMap().getZoom();
      const bounds = mapRef.current.getMap().getBounds();
      const minLat = bounds?.getSouthWest().lat;
      const minLng = bounds?.getSouthWest().lng;
      const maxLat = bounds?.getNorthEast().lat;
      const maxLng = bounds?.getNorthEast().lng;

      if (!minLat || !minLng || !maxLat || !maxLng || !zoom) return;

      const params = new URLSearchParams();
      params.append("min_lat", minLat.toString());
      params.append("min_lng", minLng.toString());
      params.append("max_lat", maxLat.toString());
      params.append("max_lng", maxLng.toString());
      params.append("zoom", zoom.toString());

      setBoundingBox(params)

      const res = await getListingList(params).finally(() => {
        scrollToTop("#listing-list-anchor");
      });
      setResult(res);

      const { data } = await getListings(params);
      setPin(data);
    }
  }, [getListingList, getListings, setBoundingBox, setResult]);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      entries.forEach(() => {
        if (mapRef.current) {
          mapRef.current.resize();
        }
      });
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (activeId) {
      getListingById(activeId.toString()).then(() => {
        scrollToTop("#listing-detail-anchor");
      });
    }
  }, [activeId, getListingById]);

  return (
    <>
      <Topbar />

      <Box
        width="100%"
        height="100%"
        bgcolor="grey.50"
        overflow="hidden"
        position="absolute"
      >
        <GridContainer id="list" layout={layout} openDetail={activeId !== null}>
          {children}
        </GridContainer>

        <MapContainer
          layout={layout}
          ref={containerRef}
          openDetail={activeId !== null}
        >
          <Map
            ref={mapRef}
            mapboxAccessToken={API_KEY}
            initialViewState={{
              latitude: DEFAULT_MAP_CENTER.lat,
              longitude: DEFAULT_MAP_CENTER.lng,
              zoom: DEFAULT_MAP_ZOOM,
            }}
            style={{ width: "100%", height: "100%" }}
            mapStyle="mapbox://styles/mapbox/streets-v9"
            onLoad={onFetchListings}
            onDragEnd={onFetchListings}
            onZoomEnd={onFetchListings}
          >
            {pin?.map((listing, id) => (
              <Marker
                key={id}
                latitude={listing.coordinate.coordinates[1]}
                longitude={listing.coordinate.coordinates[0]}
                onClick={() => setActiveId(BigInt(listing.dp_id))}
                style={{
                  zIndex:
                    BigInt(data?.data.dp_id || 0) === BigInt(listing.dp_id) ||
                    hoverId === BigInt(listing.dp_id) ||
                    activeId === BigInt(listing.dp_id)
                      ? 1
                      : 0,
                }}
              >
                {BigInt(data?.data.dp_id || 0) === BigInt(listing.dp_id) ||
                activeId === BigInt(listing.dp_id) ||
                hoverId === BigInt(listing.dp_id) ? (
                  <Box
                    px={0.75}
                    border={1.5}
                    borderRadius={4}
                    borderColor="white"
                    sx={{ cursor: "pointer" }}
                    boxShadow={hoverId === BigInt(listing.dp_id) ? 3 : 1}
                    bgcolor={
                      hoverId === BigInt(listing.dp_id)
                        ? "error.main"
                        : "error.light"
                    }
                    onMouseEnter={() => setHoverId(BigInt(listing.dp_id))}
                    onMouseLeave={() => setHoverId(null)}
                  >
                    <Typography color="white" variant="text-xs">
                      {compactPrice(listing.price)}
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    width={16}
                    height={16}
                    border={1.5}
                    borderColor="white"
                    borderRadius="50%"
                    sx={{ cursor: "pointer" }}
                    boxShadow={hoverId === BigInt(listing.dp_id) ? 3 : 1}
                    bgcolor={
                      hoverId === BigInt(listing.dp_id)
                        ? "error.main"
                        : "error.light"
                    }
                    onMouseEnter={() => setHoverId(BigInt(listing.dp_id))}
                    onMouseLeave={() => setHoverId(null)}
                  />
                )}
              </Marker>
            ))}
          </Map>
        </MapContainer>

        <DetailContainer open={activeId !== null}>
          <DrawerEdge
            isVisible={activeId !== null}
            onClick={() => setActiveId(null)}
          />
          {data?.data.picture_urls ? (
            <Box width="100%" height={260} position="relative">
              <Image
                fill
                priority
                sizes="100%"
                placeholder="blur"
                blurDataURL="/placeholder.svg"
                alt={data?.data.picture_urls[0]}
                src={data?.data.picture_urls[0]}
              />
            </Box>
          ) : null}
          <Divider />
          <Box
            display="flex"
            overflow="auto"
            flexDirection="column"
            height="calc(100% - 260px)"
          >
            <Box id="listing-detail-anchor" />
            <Box p={2} gap={1.5} display="flex" flexDirection="column">
              <Typography variant="text-3xl" fontWeight={600}>
                {standartPrice(data?.data.price)}
              </Typography>
              <Grid container columnSpacing={1.5} wrap="nowrap">
                {data?.data
                  ? LISTING_SPECS.map((spec, id) =>
                      !!data.data[spec.name as keyof typeof data.data] ? (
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
                            {
                              data.data[
                                spec.name as keyof typeof data.data
                              ] as string
                            }{" "}
                            {spec.suffix}
                          </Typography>
                        </Grid>
                      ) : null
                    )
                  : null}
              </Grid>
              <Typography fontWeight={600}>Detail Properti</Typography>
              <Table>
                <TableBody>
                  {data?.data
                    ? DETAIL_LISTING_SPECS.map((spec, index) =>
                        spec.name in data.data ? (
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
                              {
                                data.data[
                                  spec.name as keyof typeof data.data
                                ] as string
                              }
                            </TableCell>
                          </TableRow>
                        ) : null
                      )
                    : null}
                </TableBody>
              </Table>
              <Typography fontWeight={600}>Deskripsi</Typography>
              <Typography
                whiteSpace="pre-wrap"
                overflow="hidden"
                variant="text-sm"
              >
                {data?.data.description}
              </Typography>
            </Box>
            <Box flexGrow={1} />
            <AppBar position="sticky" color="default" sx={{ bottom: 0 }}>
              <Toolbar sx={{ gap: 1, justifyContent: "space-between" }}>
                <Button variant="contained">Hubungi Penjual</Button>
                <Button startIcon={<LaunchRounded />} onClick={handleCenter}>
                  Pusatkan Map
                </Button>
              </Toolbar>
            </AppBar>
          </Box>
        </DetailContainer>
      </Box>

      {!id ? (
        <Fab
          size="small"
          variant="extended"
          sx={{
            gap: 0.5,
            bottom: 16,
            left: "50%",
            position: "absolute",
            color: "primary.main",
            transform: "translateX(-50%)",
            display: { xs: "flex", md: "none" },
          }}
          onClick={() => setLayout(layout === "map" ? "split" : "map")}
        >
          {layout === "map" ? (
            <GridViewRounded fontSize="small" />
          ) : (
            <MapRounded fontSize="small" />
          )}
          {layout === "map" ? "Open List" : "Open Map"}
        </Fab>
      ) : null}
    </>
  );
};

export default LayoutView;
