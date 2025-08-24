import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <head>
  <title>Homeefy</title>
        <meta
          name="description"
          content="Homeefy creates refined, modern luxury interiors tailored to how you live. Our work. Your luxury." 
        />
        <meta name="generator" content="v0.app" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

export const metadata = {
  title: 'Homeefy',
  description: 'Our work. Your luxury. Refined interior design shaped around you.',
  generator: 'v0.app'
};
