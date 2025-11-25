import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "NextShop | Premium Electronics",
    description: "Experience the future of shopping",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Providers>
                    <Navbar />
                    <main style={{ minHeight: 'calc(100vh - 300px)' }}>
                        {children}
                    </main>
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
