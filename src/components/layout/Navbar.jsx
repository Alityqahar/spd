import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { Logo } from '../common/Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const navItems = [['/', 'Beranda'], ['/daftar', 'Pendaftaran'], ['/dashboard', 'Dashboard']]
  return <header className="site-header"><div className="container nav-wrap"><Logo /><nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Navigasi utama">{navItems.map(([path, label]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}<Link to="/daftar" onClick={() => setOpen(false)} className="nav-cta">Gabung sekarang <ArrowRight size={16} /></Link></nav><div className="nav-actions"><button className="icon-button theme-toggle" aria-label={theme === 'light' ? 'Aktifkan dark mode' : 'Aktifkan light mode'} onClick={toggleTheme}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button><button className="menu-button" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></div></header>
}
