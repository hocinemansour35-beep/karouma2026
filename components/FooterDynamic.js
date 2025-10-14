import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FooterDynamic(){
  const [msgs, setMsgs] = useState([])
  const [idx, setIdx] = useState(0)
  const [lang, setLang] = useState('ar')
  useEffect(()=>{ fetch('/data/messages.json').then(r=>r.json()).then(d=>setMsgs(d)) },[])

  useEffect(()=>{
    const t = setInterval(()=> setIdx(i=> (i+1) % (msgs.length||1)), 30000)
    return ()=> clearInterval(t)
  },[msgs])

  const next = ()=> setIdx(i=> (i+1) % (msgs.length||1))

  const current = msgs[idx] || {ar:'',fr:''}
  return (
    <footer style={{padding:20,marginTop:40,background:'#001B5E',color:'#fff'}}>
      <div style={{maxWidth:1000,margin:'0 auto',display:'flex',alignItems:'center',gap:12}}>
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="footer-msg" style={{flex:1}}>
            <div style={{fontSize:16}}>{current[lang]}</div>
            <div style={{marginTop:8}}>
              <button onClick={next} style={{padding:'6px 10px',borderRadius:8,border:'none',cursor:'pointer'}}>🔁 تغيير الرسالة</button>
              <select value={lang} onChange={(e)=>setLang(e.target.value)} style={{marginLeft:8,padding:6}}>
                <option value="ar">العربية</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div style={{textAlign:'center',marginTop:12,color:'#ccc'}}>© 2025 Karouma Soufi</div>
    </footer>
  )
}
