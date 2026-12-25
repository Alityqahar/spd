import { Bell, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '../common/Logo'

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Logo /><p>Membentuk karakter disiplin,<br />membangun generasi berintegritas.</p></div><div className="footer-col"><b>Jelajahi</b><Link to="/">Beranda</Link><Link to="/daftar">Pendaftaran</Link><Link to="/dashboard">Dashboard publik</Link></div><div className="footer-col"><b>Hubungi kami</b><a href="mailto:spd@stis.ac.id"><Mail size={15} />spd@stis.ac.id</a><a href="tel:+6282173764709"><Bell size={15} /> +62 821-73764-709 (Haura)</a><span>Jakarta, Indonesia</span></div><div className="footer-col social-col"><b>Ikuti perjalanan kami</b><div className="socials"><a href="https://www.instagram.com/spdstis/" aria-label="Instagram" target='_blank'>ig</a><a href="https://x.com/spdstis" aria-label="X" target='_blank'>X</a></div><span className="footer-status"><i /> Sistem aktif</span></div></div><div className="container footer-bottom"><span>© 2024 SPD. Prototype untuk pembelajaran.</span><span>Privasi terjaga <ShieldCheck size={14} /></span></div></footer>
}
