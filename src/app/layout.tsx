import '@/app/globals.css'
import { ReactNode } from 'react'


export const metadata = {
  icons: {
    icon: '/favicon.ico?v=2', // Adding ?v=2 makes the browser think it's a brand new file
},
  title: 'Artist Search',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 border-b">Artist Search</header>
        <main className="p-6">{children}</main>
        <footer className="p-4 border-t text-sm">© Artist Search</footer>
      </body>
    </html>
  )
}
