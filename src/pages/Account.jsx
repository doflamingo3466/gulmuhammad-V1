import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import images from '../data/images';

function ReviewForm({ order, item, existing, onSave }) {
  const [rating, setRating] = useState(existing?.rating || 5);
  const [title, setTitle] = useState(existing?.title || '');
  const [body, setBody] = useState(existing?.body || '');
  const [editing, setEditing] = useState(!existing);
  function submit(event) {
    event.preventDefault();
    onSave({ rating: Number(rating), title: title.trim(), body: body.trim() });
    setEditing(false);
  }
  return <div className="customer-review-card">
    <div className="customer-review-top"><div><b>{item.name}</b><small>Order {order.id} · Delivered</small></div>{existing && !editing && <span className="review-published">Published</span>}</div>
    {existing && !editing ? <><div className="stars">{'★'.repeat(existing.rating)}{'☆'.repeat(5-existing.rating)}</div><b>{existing.title}</b><p>{existing.body}</p><button className="text-link" type="button" onClick={() => setEditing(true)}>Edit your review</button></> :
      <form className="customer-review-form" onSubmit={submit}>
        <label>Your rating</label><div className="rating-picker" role="group" aria-label="Choose a rating">{[1,2,3,4,5].map(value => <button key={value} type="button" className={value <= rating ? 'selected' : ''} onClick={() => setRating(value)} aria-label={`${value} stars`}>★</button>)}</div>
        <label>Review title<input value={title} onChange={event => setTitle(event.target.value)} maxLength={70} placeholder="What stood out about this pair?" required/></label>
        <label>Your review<textarea value={body} onChange={event => setBody(event.target.value)} rows={3} maxLength={800} placeholder="Share your experience with the fit, comfort and craftsmanship…" required/></label>
        <div className="review-form-actions"><button className="btn btn-dark" type="submit">{existing ? 'Update review' : 'Publish review'} ↗</button>{existing && <button className="btn btn-light" type="button" onClick={() => setEditing(false)}>Cancel</button>}</div>
        <small>Your review will be public and marked as a verified purchase.</small>
      </form>}
  </div>;
}

export default function Account() {
  const { session, login, logout, db, setDb } = useStore();
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const orders = session ? (db.orders || []).filter(order => String(order.email || '').trim().toLowerCase() === String(session.email || '').trim().toLowerCase()) : [];
  const lifetimeSpend = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  function saveReview(order, item, reviewData) {
    const reviewId = `${order.id}-${item.id}-${String(item.size || '').replace(/\s/g, '')}`;
    const current = db.reviews || [];
    const previous = current.find(review => review.id === reviewId);
    const review = {
      id: reviewId, productId: item.id, productName: item.name,
      productImage: item.image || '', customerName: session.name || 'Customer',
      email: session.email, orderId: order.id, size: item.size || '',
      rating: reviewData.rating, title: reviewData.title, body: reviewData.body,
      verified: true, createdAt: previous?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setDb({ ...db, reviews: previous ? current.map(entry => entry.id === reviewId ? review : entry) : [review, ...current] });
  }

  function submit(event) {
    event.preventDefault();
    if (mode === 'signup') {
      if (db.users.some(user => user.email.toLowerCase() === form.email.toLowerCase())) {
        alert('An account with this email already exists.'); return;
      }
      const user = { ...form };
      setDb({ ...db, users: [...db.users, user] });
      login({ name: user.name, email: user.email });
    } else {
      const user = db.users.find(item => item.email.toLowerCase() === form.email.toLowerCase() && item.password === form.password);
      if (!user) { alert('Email or password is incorrect.'); return; }
      login({ name: user.name, email: user.email });
    }
    navigate('/account');
  }

  if (session) return <div className="wrap account-dashboard">
    <div className="account-welcome"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>Welcome back, {session.name || 'Customer'}.</h1><p>Your orders and account details, together in one place.</p></div><button className="btn btn-light" onClick={() => { logout(); navigate('/'); }}>Sign out</button></div>
    <div className="account-stats"><article><span>ACCOUNT EMAIL</span><b>{session.email}</b></article><article><span>ORDERS PLACED</span><b>{orders.length}</b></article><article><span>LIFETIME SPENDING</span><b>${lifetimeSpend.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></article></div>
    <section className="account-orders"><div className="account-section-title"><h2>Order history</h2><Link to="/collections/all">Continue shopping ↗</Link></div>
      {orders.length ? orders.map(order => <article className="account-order-wrap" key={order.id}>
        <div className="account-order"><div><small>ORDER REFERENCE</small><b>{order.id}</b></div><div><small>DATE</small><b>{new Date(order.date).toLocaleDateString()}</b></div><div><small>STATUS</small><b className="order-status">{order.status}</b></div><div><small>ORDER TOTAL</small><b>${Number(order.total).toFixed(2)}</b></div></div>
        {String(order.status || '').toLowerCase() === 'delivered' && <div className="order-review-area"><p className="review-invite">Your order has arrived. Tell others how your pair feels.</p>{(order.items || []).map(item => {
          const reviewId = `${order.id}-${item.id}-${String(item.size || '').replace(/\s/g, '')}`;
          const existing = (db.reviews || []).find(review => review.id === reviewId);
          return <ReviewForm key={reviewId} order={order} item={item} existing={existing} onSave={data => saveReview(order, item, data)}/>;
        })}</div>}
      </article>) : <div className="empty-state">You haven't placed an order yet. Your next favourite pair is waiting.</div>}
    </section>
  </div>;

  return <div className="auth-wrap"><div className="auth-image"><img src={images.account} alt="Leather craftsmanship"/><div><p className="eyebrow light">THE GUL MUHAMMAD ATELIER</p><h2>A more considered way to shop.</h2><p>Keep your orders and personal details together, and return to the pairs you love.</p></div></div><div className="auth-form"><p className="eyebrow">CUSTOMER ACCOUNT</p><h1>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1><p>Sign in or create an account to view your order history.</p><div className="auth-tabs"><button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign In</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create Account</button></div><form onSubmit={submit}>{mode === 'signup' && <label>Full name<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required/></label>}<label>Email address<input type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} required/></label><label>Password<input type="password" minLength="6" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} required/></label><button className="btn btn-dark">{mode === 'signin' ? 'Sign in' : 'Create account'} ↗</button></form><small>Demo accounts are stored locally in this browser.</small></div></div>;
}
