import type { Metadata } from "next";

import LayoutView from "./layoutView";

export const metadata: Metadata = {
  title: "Listing Explorer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LayoutView>{children}</LayoutView>
      </body>
    </html>
  );
}
