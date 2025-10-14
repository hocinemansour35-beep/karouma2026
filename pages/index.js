import Head from 'next/head'
import Link from 'next/link'
export default function Home(){
  return (
    <div>
      <Head>
        <title>Karouma Soufi - قطع غيار السيارات</title>
      </Head>
      <header className="header">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 0'}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <img src="/SOUFI.png" alt="logo" style={{height:48}} />
            <div style={{fontWeight:700}}>Karouma Soufi</div>
          </div>
          <nav>
            <Link href="/products"><a style={{marginRight:12}}>المنتجات</a></Link>
            <Link href="/about"><a style={{marginRight:12}}>من نحن</a></Link>
            <Link href="/contact"><a>تواصل</a></Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{padding:'36px 0'}}>
        <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,alignItems:'center'}}>
          <div>
            <h1 style={{fontSize:32}}>أفضل قطع الغيار في براقي</h1>
            <p>Karouma Soufi - محل متخصص في قطع غيار السيارات. جملة وتجزئة، ونوفر خدمات تركيب واستشارة.</p>
            <div style={{marginTop:12}}>
              <Link href="/products"><a className="btn btn-primary" style={{marginRight:8}}>شاهد المنتجات</a></Link>
              <Link href="/contact"><a className="btn">تواصل معنا</a></Link>
            </div>
          </div>
          <div>
            <img src="https://via.placeholder.com/700x450?text=Karouma+Soufi" alt="محل" style={{width:'100%',borderRadius:8}} />
          </div>
        </section>
      </main>
    </div>
  )
}
