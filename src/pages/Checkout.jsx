import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
const money = value => `PKR ${Number(value || 0).toLocaleString('en-PK')}`;
export default function Checkout() {
  const { cart, subtotal, discountAmount, total, appliedCoupon, session, db, setDb, setCart, login, removeCoupon } = useStore();
  const [form, setForm] = useState({ name: session?.name || '', email: session?.email || '', phone: '', address: '', city: '', postalCode: '', paymentMethod: 'Cash on Delivery' });
  const navigate = useNavigate();
  function change(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })); }
  function submit(event) {
    event.preventDefault(); if (!cart.length) return;
    const quantitiesByProduct = cart.reduce((totals, item) => ({ ...totals, [item.id]: (totals[item.id] || 0) + Number(item.qty || 1) }), {});
    const unavailable = cart.find(item => quantitiesByProduct[item.id] > Number(db.products.find(product => product.id === item.id)?.stock ?? 10));
    if (unavailable) { alert(`${unavailable.name} does not have enough stock for this quantity.`); return; }
    const order = { id: `GM-${Date.now().toString().slice(-6)}`, ...form, items: cart, subtotal, discount: discountAmount, coupon: appliedCoupon?.code || null, total, status: 'Pending', date: new Date().toISOString() };
    setDb({ ...db, orders: [order, ...(db.orders || [])], products: db.products.map(product => { const sold = cart.filter(item => item.id === product.id).reduce((sum, item) => sum + Number(item.qty || 1), 0); return sold ? { ...product, stock: Math.max(0, Number(product.stock ?? 10) - sold) } : product; }) });
    if (!session) login({ name: form.name, email: form.email });
    setCart([]); removeCoupon(); navigate(`/order-confirmation/${order.id}`);
  }
  return <div className="wrap checkout-page"><div className="page-heading"><p className="eyebrow">A CONSIDERED LAST STEP</p><h1>Checkout</h1><p>Share your delivery details and choose your payment method.</p></div>
    <div className="checkout-grid"><form onSubmit={submit}><h2>Delivery details</h2>
      {[['name','Full name','text'],['email','Email address','email'],['phone','Phone number','tel'],['address','Street address','text'],['city','City','text'],['postalCode','Postal code','text']].map(([name,label,type]) => <label key={name}>{label}<input name={name} type={type} value={form[name]} onChange={change} required placeholder={name === 'postalCode' ? 'e.g. 38000' : ''}/></label>)}
      <label className="payment-method-field">Payment method<select name="paymentMethod" value={form.paymentMethod} onChange={change}><option>Cash on Delivery</option><option>Advance Payment</option></select><small>Payment is confirmed separately by the store.</small></label>
      <button className="btn btn-dark" type="submit">Place Order ↗</button><small>Your order details will be saved for the store team.</small></form>
      <aside className="order-summary"><h3>Your order</h3>{cart.map(item => <div key={`${item.id}-${item.size}`}><span>{item.name} × {item.qty}</span><b>{money(item.price * item.qty)}</b></div>)}<hr/><div><span>Subtotal</span><b>{money(subtotal)}</b></div>{appliedCoupon && <div className="discount-line"><span>{appliedCoupon.code} discount</span><b>−{money(discountAmount)}</b></div>}<div className="summary-total"><span>Total</span><b>{money(total)}</b></div></aside>
    </div></div>;
}
