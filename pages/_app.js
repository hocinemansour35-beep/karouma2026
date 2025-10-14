import '../styles/globals.css'
import FooterDynamic from '../components/FooterDynamic'
export default function App({ Component, pageProps }){
  return (
    <>
      <Component {...pageProps} />
      <FooterDynamic />
    </>
  )
}
