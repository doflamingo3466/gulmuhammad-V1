import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ClipboardList, Users, Tag, Mail, Star, PencilLine, LogOut, ExternalLink, Sun, Moon } from '../components/Icons';
import { useStore } from '../context/StoreContext';
export default function AdminLayout() {
  const { adminLogout } = useStore();
  const nav = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem('gm-admin-theme') || 'light');
  useEffect(() => { localStorage.setItem('gm-admin-theme', theme); }, [theme]);
  return <div className={`admin-shell ${theme === 'dark' ? 'admin-theme-dark' : 'admin-theme-light'}`}>
    <aside className="admin-sidebar"><div className="admin-brand"><img src={theme === 'dark' ? '/assets/gul-muhammad-symbol-light.png' : '/assets/gul-muhammad-symbol-dark.png'} alt=""/>GUL MUHAMMAD<small>SHOEMAKERS OPERATIONS</small></div><span className="admin-nav-label">WORKSPACE</span>
      <NavLink end to="/admin"><LayoutDashboard /> Overview</NavLink><NavLink to="/admin/products"><Package /> Catalog & Stock</NavLink><NavLink to="/admin/orders"><ClipboardList /> Orders & Status</NavLink><NavLink to="/admin/customers"><Users /> Customers</NavLink><NavLink to="/admin/coupons"><Tag /> Coupons & Ribbon</NavLink><NavLink to="/admin/messages"><Mail /> Contact Messages</NavLink><NavLink to="/admin/reviews"><Star /> Customer Reviews</NavLink><NavLink to="/admin/website"><PencilLine /> Website Content</NavLink>
      <div className="admin-side-bottom"><button className="admin-theme-toggle" type="button" onClick={() => setTheme(value => value === 'light' ? 'dark' : 'light')}><span className="admin-theme-track"><Sun size={14}/><Moon size={14}/><i className="admin-theme-thumb"/></span>{theme === 'dark' ? 'Dark appearance' : 'Light appearance'}</button><a href="/" target="_blank" rel="noreferrer"><ExternalLink /> View Storefront</a><button onClick={() => { adminLogout(); nav('/admin/login'); }}><LogOut /> Sign Out</button></div>
    </aside><main className="admin-main"><header className="admin-top"><span>GUL MUHAMMAD / OPERATIONS</span><b>SHOEMAKERS ADMIN</b></header><Outlet /></main>
  </div>;
}
