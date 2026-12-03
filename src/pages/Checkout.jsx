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
    const order = { id: `GM-${Date.now().toString().slice(-6)}`, ...form, items: cart, subtotal, discount: discountAmount, coupon: appliedCoupon?.code || null, total, status: 'Pending', date: new Date().toISOString() };
    setDb({ ...db, orders: [order, ...(db.orders || [])] });
    if (!session) login({ name: form.name, email: form.email });
    setCart([]); removeCoupon(); navigate(`/order-confirmation/${order.id}`);
  }
  return <div className="wrap checkout-page"><div className="page-heading"><p className="eyebrow">A CONSIDERED LAST STEP</p><h1>Checkout</h1><p>Share your delivery details and choose a demo payment method.</p></div>
    <div className="checkout-grid"><form onSubmit={submit}><h2>Delivery details</h2>
      {[['name','Full name','text'],['email','Email address','email'],['phone','Phone number','tel'],['address','Street address','text'],['city','City','text'],['postalCode','Postal code','text']].map(([name,label,type]) => <label key={name}>{label}<input name={name} type={type} value={form[name]} onChange={change} required placeholder={name === 'postalCode' ? 'e.g. 38000' : ''}/></label>)}
      <label className="payment-method-field">Payment method<select name="paymentMethod" value={form.paymentMethod} onChange={change}><option>Cash on Delivery</option><option>Advance Payment</option></select><small>Demo only — no real payment will be collected.</small></label>
      <button className="btn btn-dark" type="submit">Place Demo Order ↗</button><small>This demo checkout records the order locally.</small></form>
      <aside className="order-summary"><h3>Your order</h3>{cart.map(item => <div key={`${item.id}-${item.size}`}><span>{item.name} × {item.qty}</span><b>{money(item.price * item.qty)}</b></div>)}<hr/><div><span>Subtotal</span><b>{money(subtotal)}</b></div>{appliedCoupon && <div className="discount-line"><span>{appliedCoupon.code} discount</span><b>−{money(discountAmount)}</b></div>}<div className="summary-total"><span>Total</span><b>{money(total)}</b></div></aside>
    </div></div>;
}
