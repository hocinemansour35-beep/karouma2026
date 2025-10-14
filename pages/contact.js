export default function Contact(){
  return (
    <div className="container" style={padding:'24px 0'}>
      <h2 style={fontSize:24}>تواصل معنا / Contact</h2>
      <p>الهاتف: +213 557 47 13 24</p>
      <p>العنوان: قسم رقم 110، طريق الأربعاء، براقي، الجزائر</p>
      <a className="btn btn-whatsapp" href="https://wa.me/213557471324" target="_blank" rel="noreferrer">راسلنا على واتساب</a>
      <div style={marginTop:16}>
        <iframe src="https://www.google.com/maps?q=قسم+رقم+110+طريق+الأربعاء+براقي+الجزائر&output=embed" width="100%" height="350" style="border:0;border-radius:8px;" allowFullScreen="" loading="lazy"></iframe>
      </div>
    </div>
  )
}
