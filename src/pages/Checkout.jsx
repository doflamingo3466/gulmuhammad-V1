import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
export default function Checkout() {
    const { cart, subtotal, discountAmount, total, appliedCoupon, session, db, setDb, setCart, login, removeCoupon } = useStore();
    const [form, setForm] = useState({ name: session?.name || '', email: session?.email || '', phone: '', address: '', city: '', country: 'Pakistan' });
    const navigate = useNavigate();
    function change(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })); }
    function submit(event) {
        event.preventDefault();
        if (!cart.length)
            return;
        const order = { id: `GM-${Date.now().toString().slice(-6)}`, ...form, items: cart, subtotal, discount: discountAmount, coupon: appliedCoupon?.code || null, total, status: 'Pending', date: new Date().toISOString() };
        setDb({ ...db, orders: [order, ...(db.orders || [])] });
        if (!session)
            login({ name: form.name, email: form.email });
        setCart([]);
        removeCoupon();
        navigate(`/order-confirmation/${order.id}`);
    }
    return <div className="wrap checkout-page"><div className="page-heading"><p className="eyebrow">A CONSIDERED LAST STEP</p><h1>Checkout</h1><p>Complete your delivery details to place your demo order.</p></div>
    <div className="checkout-grid"><form onSubmit={submit}><h2>Delivery details</h2>{[['name', 'Full name'], ['email', 'Email address'], ['phone', 'Phone number'], ['address', 'Street address'], ['city', 'City'], ['country', 'Country']].map(([name, label]) => <label key={name}>{label}<input name={name} value={form[name]} onChange={change} required/></label>)}<button className="btn btn-dark" type="submit">Place Demo Order ↗</button><small>This demo checkout does not process payments.</small></form>
      <aside className="order-summary"><h3>Your order</h3>{cart.map(item => <div key={`${item.id}-${item.size}`}><span>{item.name} × {item.qty}</span><b>${(item.price * item.qty).toFixed(2)}</b></div>)}<hr /><div><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>{appliedCoupon && <div className="discount-line"><span>{appliedCoupon.code} discount</span><b>−${discountAmount.toFixed(2)}</b></div>}<div className="summary-total"><span>Total</span><b>${total.toFixed(2)}</b></div></aside>
    </div></div>;
}
