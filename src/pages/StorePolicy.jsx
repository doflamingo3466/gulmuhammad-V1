import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function StorePolicy({ type }) {
  const { db } = useStore();
  const content = db.siteContent || {};
  const delivery = type === 'delivery';
  const title = delivery ? 'Delivery Information' : 'Returns & Exchanges';
  const body = delivery ? content.shippingNote : content.returnPolicy;
  const fallback = delivery
    ? 'We deliver across Pakistan. Our team will contact you to confirm your order and delivery details. Delivery timelines and charges, where applicable, will be confirmed before dispatch.'
    : 'For help with sizing, exchanges or an order, contact our support team with your order details. Items must be unused and in their original condition for an exchange request to be reviewed.';
  return <section className="policy-page wrap"><p className="policy-kicker">GUL MUHAMMAD SHOEMAKERS</p><h1>{title}</h1><p className="policy-intro">Clear information, with help from our team whenever you need it.</p><div className="policy-copy">{(body || fallback).split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><p className="policy-contact">Need help? <Link to="/contact">Contact our team ↗</Link></p></section>;
}
