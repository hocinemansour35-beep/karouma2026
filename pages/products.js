import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Products(){
  const [items, setItems] = useState([])
  useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(d=>setItems(d)) },[])
  return (
    <div className="container" style={{padding:'24px 0'}}>
      <h2 style={{fontSize:24}}>المنتجات</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:16}}>
        {items.map(p=> (
          <div key={p.id} style={{border:'1px solid #eee',padding:12,borderRadius:8}}>
            <img src={p.image} alt={p.name} style={{width:'100%',height:160,objectFit:'cover',borderRadius:6}} />
            <h3 style={{marginTop:8}}>{p.name}</h3>
            <p style={{fontSize:13,color:'#666'}}>{p.brand} • {p.category}</p>
            <p style={{marginTop:8}}>{p.description}</p>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
              <div style={{fontWeight:700}}>{p.price}</div>
              <a className="btn btn-whatsapp" href={`https://wa.me/213557471324?text=${encodeURIComponent('اهلا، اريد معلومات عن '+p.name)}`} target="_blank" rel="noreferrer">واتساب</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
