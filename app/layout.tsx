import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

// title that shows in the browser tab
export const metadata: Metadata = {
  title: "IMR Movie list",
};

// wraps every page with the navbar and footer
// children is whatever page is being shown (here it's just page.tsx)
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
