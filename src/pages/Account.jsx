import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import images from '../data/images';
export default function Account() {
    const { session, login, logout, db, setDb } = useStore();
    const [mode, setMode] = useState('signin');
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();
    const orders = session ? (db.orders || []).filter(order => String(order.email || '').trim().toLowerCase() === String(session.email || '').trim().toLowerCase()) : [];
    const lifetimeSpend = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    function submit(event) {
        event.preventDefault();
        if (mode === 'signup') {
            if (db.users.some(user => user.email.toLowerCase() === form.email.toLowerCase())) {
                alert('An account with this email already exists.');
                return;
            }
            const user = { ...form };
            setDb({ ...db, users: [...db.users, user] });
            login({ name: user.name, email: user.email });
        }
        else {
            const user = db.users.find(item => item.email.toLowerCase() === form.email.toLowerCase() && item.password === form.password);
            if (!user) {
                alert('Email or password is incorrect.');
                return;
            }
            login({ name: user.name, email: user.email });
        }
        navigate('/account');
    }
    if (session)
        return <div className="wrap account-dashboard"><div className="account-welcome"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>Welcome back, {session.name || 'Customer'}.</h1><p>Your orders and account details, together in one place.</p></div><button className="btn btn-light" onClick={() => { logout(); navigate('/'); }}>Sign out</button></div>
    <div className="account-stats"><article><span>ACCOUNT EMAIL</span><b>{session.email}</b></article><article><span>ORDERS PLACED</span><b>{orders.length}</b></article><article><span>LIFETIME SPENDING</span><b>${lifetimeSpend.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></article></div>
    <section className="account-orders"><div className="account-section-title"><h2>Order history</h2><Link to="/collections/all">Continue shopping ↗</Link></div>{orders.length ? orders.map(order => <article className="account-order" key={order.id}><div><small>ORDER REFERENCE</small><b>{order.id}</b></div><div><small>DATE</small><b>{new Date(order.date).toLocaleDateString()}</b></div><div><small>STATUS</small><b className="order-status">{order.status}</b></div><div><small>ORDER TOTAL</small><b>${Number(order.total).toFixed(2)}</b></div></article>) : <div className="empty-state">You haven't placed an order yet. Your next favourite pair is waiting.</div>}</section>
  </div>;
    return <div className="auth-wrap"><div className="auth-image"><img src={images.account} alt="Leather craftsmanship"/><div><p className="eyebrow light">THE GUL MUHAMMAD ATELIER</p><h2>A more considered way to shop.</h2><p>Keep your orders and personal details together, and return to the pairs you love.</p></div></div><div className="auth-form"><p className="eyebrow">CUSTOMER ACCOUNT</p><h1>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1><p>Sign in or create an account to view your order history.</p><div className="auth-tabs"><button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign In</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create Account</button></div><form onSubmit={submit}>{mode === 'signup' && <label>Full name<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required/></label>}<label>Email address<input type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} required/></label><label>Password<input type="password" minLength="6" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} required/></label><button className="btn btn-dark">{mode === 'signin' ? 'Sign in' : 'Create account'} ↗</button></form><small>Demo accounts are stored locally in this browser.</small></div></div>;
}
