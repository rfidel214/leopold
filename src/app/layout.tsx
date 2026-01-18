import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { RouteProvider } from "@/providers/router-provider";
import { Theme } from "@/providers/theme";
import "@/styles/globals.css";
import { cx } from "@/utils/cx";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

// TODO: Add custom Leupold fonts to public/fonts/
// See FONTS_NEEDED.md for instructions
// Uncomment when fonts are available:
// 
// import localFont from "next/font/local";
// 
// const pureHeart = localFont({
//     src: [{ path: "../fonts/pure-heart-bold.woff2", weight: "400", style: "normal" }],
//     variable: "--font-hero",
//     display: "swap",
// });
// 
// const metropolis = localFont({
//     src: [
//         { path: "../fonts/metropolis-regular.woff2", weight: "400", style: "normal" },
//         { path: "../fonts/metropolis-medium.woff2", weight: "500", style: "normal" },
//         { path: "../fonts/metropolis-semibold.woff2", weight: "600", style: "normal" },
//     ],
//     variable: "--font-body",
//     display: "swap",
// });

export const metadata: Metadata = {
    title: "Leupold — BE RELENTLESS",
    description: "Premium optics and gear for the relentless hunter. Exclusive access, insider content, and gear that keeps you ahead of the hunt.",
};

export const viewport: Viewport = {
    themeColor: "#7f56d9",
    colorScheme: "light dark",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cx(inter.variable, "bg-primary antialiased")}>
                <RouteProvider>
                    <Theme>{children}</Theme>
                </RouteProvider>
            </body>
        </html>
    );
}
