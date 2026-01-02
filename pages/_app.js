import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import '@/styles/globals.css'
import { CookieProvider } from '@/context/cookiesContext'

export default function App({ Component, pageProps }) {
  return (
    <CookieProvider>
      <Component {...pageProps} />
    </CookieProvider>
  )
}