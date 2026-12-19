import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import StoreProvider from "./store/StoreProvider";

export const metadata = {
  // Keep metadataBase omitted so Next.js preserves the trailing "/" on the
  // homepage canonical URL ("https://www.phonixmobile.store/") with trailingSlash: false.
  title: {
    default: "Best Mobile Repair in Tiruppur | Phonix Mobile Service",
    template: "%s",
  },
  description:
    "Top-rated mobile repair in Tiruppur since 2016. 30-min screen & battery change, chip-level IC repair, 90-day warranty & accessories. Call or visit Tirupur!",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          {children}
          <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        </StoreProvider>
      </body>
    </html>
  );
}
