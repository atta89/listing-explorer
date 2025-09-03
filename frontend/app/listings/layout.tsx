import { PropsWithChildren } from "react";
import LayoutView from "./layoutView";

const Layout = async ({ children }: PropsWithChildren) => {
  return <LayoutView>{children}</LayoutView>;
};

export default Layout;
