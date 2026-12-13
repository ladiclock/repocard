import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, Instrument_Sans, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const ui = Instrument_Sans({ subsets: ["latin"], variable: "--font-ui" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const gallery = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-gallery",
});

const app = Archivo({ subsets: ["latin"], variable: "--font-app", axes: ["wdth"] });

export const metadata: Metadata = {
    title: "Repocard",
    description: "Design a social preview image for your GitHub repository and export it at 1280 × 640.",
    icons: {
        icon: [
            { rel: "icon", type: "image/png", sizes: "192x192", url: "/icon-192x192.png" },
            { rel: "icon", type: "image/png", sizes: "512x512", url: "/icon-512x512.png" },
        ],
        apple: "/apple-touch-icon.png",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light dark",
};

const themeScript = `try{var t=localStorage.getItem("theme");var d=t==="dark"||((t===null||t==="auto")&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body
                className={`${ui.variable} ${display.variable} ${mono.variable} ${serif.variable} ${gallery.variable} ${app.variable} font-sans antialiased`}
            >
                {children}
                <Analytics />
            </body>
        </html>
    );
}
