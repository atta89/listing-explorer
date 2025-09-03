"use client";

import { PropsWithChildren } from "react";
import {
  CssBaseline,
  StyledEngineProvider,
  ThemeProvider,
} from "@mui/material";

import { muiTheme } from "./_theme";
import {
  ActiveIdProvider,
  BoundingBoxProvider,
  LayoutTypeProvider,
  ListingDataProvider,
} from "./_hooks";

const LayoutView = ({ children }: PropsWithChildren) => {
  return (
    <>
      <CssBaseline />
      <StyledEngineProvider>
        <ThemeProvider theme={muiTheme}>
          <LayoutTypeProvider>
            <ActiveIdProvider>
              <ListingDataProvider>
                <BoundingBoxProvider>{children}</BoundingBoxProvider>
              </ListingDataProvider>
            </ActiveIdProvider>
          </LayoutTypeProvider>
        </ThemeProvider>
      </StyledEngineProvider>
    </>
  );
};

export default LayoutView;
