import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import NavigationHeader from '@/components/NavigationHeader'
import Footer from '@/components/Footer'


const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'NAGAR PALIKA PARISHAD, ETAH',
  description: 'Official website of Nagar Palika Parishad, Etah - Empowering citizens through digital transparency and efficient municipal services',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
  <html 
    lang="en" 
    suppressHydrationWarning
    data-scroll-behavior="smooth"
    className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
  >
    <body className="font-sans antialiased bg-background text-foreground">
      <NavigationHeader />
      {children}
      {process.env.NODE_ENV === 'production' && <Analytics />}
      <Footer />
    </body>
  </html>
)
}
