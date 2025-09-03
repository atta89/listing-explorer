import { MouseEventHandler } from "react";
import { Card, CardActionArea, styled } from "@mui/material";
import { ArrowLeft } from "@mui/icons-material";

type DrawerEdgeProps = {
  isVisible: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const AnimatedCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})<{
  isVisible: boolean;
}>(({ theme }) => ({
  transition: theme.transitions.create(["margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  top: 12,
  right: 0,
  position: "absolute",
  borderRadius: "0 12px 12px 0",
  variants: [
    {
      props: ({ isVisible }) => isVisible,
      style: {
        transition: theme.transitions.create(["margin"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        marginRight: "-32px",
      },
    },
  ],
}));

const DrawerEdge = ({ isVisible, onClick }: DrawerEdgeProps) => (
  <AnimatedCard elevation={3} isVisible={isVisible}>
    <CardActionArea onClick={onClick} sx={{ width: 32, height: 54 }}>
      {<ArrowLeft />}
    </CardActionArea>
  </AnimatedCard>
);

export default DrawerEdge;
