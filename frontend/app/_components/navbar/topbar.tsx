import {
  GridViewRounded,
  MapRounded,
  Search,
  SpaceDashboardOutlined,
  TuneRounded,
  VerticalSplitRounded,
} from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  IconButton,
  InputBase,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  styled,
  Toolbar,
  Typography,
} from "@mui/material";
import { MouseEvent, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import { LayoutType, useActiveId, useLayoutType } from "@/app/_hooks";

const SearchContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open?: boolean }>(({ theme }) => {
  return {
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    width: "50%",
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          width: 0,
          marginRight: "50%",
        },
      },
    ],
    [theme.breakpoints.down("md")]: {
      width: "100%",
    },
  };
});

const Topbar = () => {
  const { id } = useParams();
  const { activeId } = useActiveId();
  const { layout, setLayout } = useLayoutType();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLayout = (layout: LayoutType) => {
    setLayout(layout);
    handleClose();
  };

  const MENU_LAYOUT = [
    {
      label: "split",
      icon: <VerticalSplitRounded />,
      onClick: () => handleLayout("split"),
    },
    {
      label: "map",
      icon: <MapRounded />,
      onClick: () => handleLayout("map"),
    },
    {
      label: "grid",
      icon: <GridViewRounded />,
      onClick: () => handleLayout("grid"),
    },
  ];

  return (
    <>
      <AppBar color="transparent" elevation={0} sx={{ flexDirection: "row" }}>
        <SearchContainer open={activeId !== null}>
          <Toolbar sx={{ gap: 2, height: 64 }}>
            <Paper
              elevation={2}
              variant={layout === "map" ? "elevation" : "outlined"}
              sx={{
                px: 2,
                py: 0.5,
                gap: 2,
                height: 42,
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                borderColor: "grey.400",
              }}
            >
              <Image src="/next.svg" alt="logo" width={32} height={32} />
              <InputBase fullWidth placeholder="Search locations..." />
              <IconButton size="small">
                <Search fontSize="small" />
              </IconButton>
            </Paper>
            <Button
              size="large"
              color="inherit"
              startIcon={<TuneRounded />}
              variant={layout === "map" ? "contained" : "outlined"}
              sx={{ bgcolor: "white", borderColor: "grey.400" }}
            >
              Filter
            </Button>
          </Toolbar>
        </SearchContainer>
        <Toolbar
          sx={{
            gap: 2,
            width: "50%",
            display: { xs: "none", md: "flex" },
          }}
        >
          <Box flexGrow={1} textAlign="right">
            {!id ? (
              <Button
                size="small"
                color="inherit"
                variant={layout === "grid" ? "outlined" : "contained"}
                sx={{
                  mr: 2,
                  px: 0.5,
                  height: 42,
                  minWidth: 0,
                  bgcolor: "white",
                  borderColor: "grey.400",
                  flexDirection: "column",
                }}
                onClick={handleClick}
              >
                <SpaceDashboardOutlined fontSize="small" />
                <Typography variant="text-xs">Layout</Typography>
              </Button>
            ) : null}
          </Box>
        </Toolbar>
      </AppBar>
      <Menu
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          list: { dense: true, sx: { px: 1 } },
          paper: { sx: { mt: 1, minWidth: 180 } },
        }}
      >
        {MENU_LAYOUT.map(({ label, icon, onClick }) => (
          <MenuItem
            key={label}
            onClick={onClick}
            selected={layout === label}
            disabled={label === "grid" && activeId !== null}
            sx={{
              textTransform: "capitalize",
              color: layout === label ? "primary.main" : "",
            }}
          >
            <ListItemIcon sx={{ color: layout === label ? "inherit" : "" }}>
              {icon}
            </ListItemIcon>
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default Topbar;
