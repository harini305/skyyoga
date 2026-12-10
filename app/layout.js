import localFont from "next/font/local";
import "./globals.css";

// Font 1: Montserrat, the logo font ("YOGA & MEDITATION" lettering), for UI and body.
const sans = localFont({
  src: [
    { path: "./fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

// Font 2: Rozha One, display headings only.
const display = localFont({
  src: [{ path: "./fonts/rozha-one-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "SKY Yoga & Meditation | Authentic Yoga Teacher Training in Ubud, Bali",
  description:
    "Traditional Hatha Yoga Teacher Trainings from India, taught in our jungle eco-village in Pejeng, Ubud. 200H and 300H YTT, Sound Healing course and daily classes.",
};

export const viewport = { themeColor: "#141006" };

// Starts every load at the top, and shows all content if the motion system never starts.
const boot = `try{history.scrollRestoration='manual';if(!location.hash)window.scrollTo(0,0);}catch(e){}
document.documentElement.classList.add('js');
setTimeout(function(){var d=document.documentElement;if(!d.classList.contains('motion-ready'))d.classList.add('no-motion');},2500);`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
