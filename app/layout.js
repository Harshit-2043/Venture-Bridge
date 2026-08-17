import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  metadataBase: new URL("https://venturebridge.co.in"),
  title: {
    default: "VentureBridge — Bridging Capital. Building Futures.",
    template: "%s — VentureBridge",
  },
  description:
    "VentureBridge helps founders start, manage and scale their businesses — from incorporation and compliance to fundraising, valuation and M&A advisory.",
  icons: {
    icon: "/brand/VentureBridgeIcon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
