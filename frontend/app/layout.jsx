import './globals.css'

export const metadata = {
  title: 'RouteWise - Smart Delivery System',
  description: 'Intelligent delivery route optimization for small shops',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

