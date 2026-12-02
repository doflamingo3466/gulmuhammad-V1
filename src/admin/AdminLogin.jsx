import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
export default function AdminLogin() { const [email, setEmail] = useState('admin@gulmuhammad.pk'), [password, setPassword] = useState('admin123'); const { adminLogin } = useStore(); const nav = useNavigate(); return <div className="admin-login"><div className="admin-login-card"><span className="eyebrow">GUL MUHAMMAD · ATELIER OPERATIONS</span><h1>Admin Portal</h1><p>Sign in to manage the digital flagship.</p><form onSubmit={e => { e.preventDefault(); if (email === 'admin@gulmuhammad.pk' && password === 'admin123') {
    adminLogin({ name: 'Atelier Admin', email, role: 'admin' });
    nav('/admin');
}
else
    alert('Invalid demo administrator credentials.'); }}><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)}/></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)}/></label><button className="btn btn-dark">Enter Admin ↗</button></form><small>Demo access: admin@gulmuhammad.pk / admin123</small></div></div>; }
