import { Link } from 'react-router-dom'

export function Logo() {
  return <Link to="/" className="logo" aria-label="SPD beranda"><span className="logo-mark">S</span><span>SPD<span className="logo-dot">.</span></span></Link>
}
