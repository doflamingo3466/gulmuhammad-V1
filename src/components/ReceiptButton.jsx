import { Download } from 'lucide-react';

const money = value => `PKR ${Number(value || 0).toLocaleString('en-PK')}`;
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export default function ReceiptButton({ order }) {
  function downloadReceipt() {
    const rows = (order.items || []).map(item => `
      <tr><td><strong>${safe(item.name || 'Footwear')}</strong><small>Size: ${safe(item.size || '—')} · Quantity: ${Number(item.qty || 1)}</small></td>
      <td>${money(Number(item.price || 0) * Number(item.qty || 1))}</td></tr>`).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Gul Muhammad Shoemakers — ${safe(order.id)}</title>
    <style>
      *{box-sizing:border-box}body{margin:0;padding:32px;background:#f4f0ed;color:#29151c;font:14px/1.55 Arial,sans-serif}.receipt{max-width:720px;margin:auto;background:#fff;padding:42px 48px;border:1px solid #e8ded8}
      .brand{display:flex;align-items:center;gap:14px;border-bottom:2px solid #3c1424;padding-bottom:22px}.mark{width:48px;height:48px;display:grid;place-items:center;border:1px solid #a87942;color:#a87942;font:700 18px Georgia,serif}.brand h1{margin:0;color:#3c1424;font:700 20px Georgia,serif;letter-spacing:1px}.brand p{margin:4px 0 0;color:#8b777c;font-size:10px;letter-spacing:2px;text-transform:uppercase}
      .heading{display:flex;justify-content:space-between;gap:20px;margin:28px 0}.heading h2{font:30px Georgia,serif;margin:0 0 5px}.muted{color:#88787b;font-size:12px}.details{display:grid;grid-template-columns:1fr 1fr;gap:22px;padding:18px 0;border-block:1px solid #eee5e0}.details b{display:block;margin-bottom:5px;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#9b805f}.details p{margin:2px 0}
      table{width:100%;border-collapse:collapse;margin:24px 0}th{text-align:left;font-size:10px;letter-spacing:1px;color:#927d7e;text-transform:uppercase;padding:10px 0;border-bottom:1px solid #e9dfda}td{padding:15px 0;border-bottom:1px solid #f0e9e5;vertical-align:top}td:last-child,th:last-child{text-align:right;white-space:nowrap}td small{display:block;color:#8b7c7f;margin-top:4px}.totals{width:min(300px,100%);margin-left:auto}.totals div{display:flex;justify-content:space-between;padding:7px 0}.totals .grand{border-top:2px solid #3c1424;margin-top:8px;padding-top:13px;font-size:17px;font-weight:bold}.footer{margin-top:35px;padding-top:18px;border-top:1px solid #eee5e0;text-align:center;color:#8b7c7f;font-size:11px}.footer strong{display:block;color:#3c1424;font:18px Georgia,serif;margin-bottom:5px}.print{display:block;margin:24px auto 0;border:0;background:#3c1424;color:#fff;padding:13px 22px;cursor:pointer}
      @media print{body{padding:0;background:white}.receipt{border:0;padding:28px 32px}.print{display:none}}@media(max-width:560px){body{padding:10px}.receipt{padding:24px 20px}.heading{flex-direction:column}.details{grid-template-columns:1fr}}
    </style></head><body><main class="receipt"><header class="brand"><div class="mark">GM</div><div><h1>GUL MUHAMMAD SHOEMAKERS</h1><p>Crafted with care · Made to be worn</p></div></header>
    <section class="heading"><div><h2>Payment receipt</h2><div class="muted">Thank you for choosing our craftsmanship.</div></div><div><b>RECEIPT</b><div>${safe(order.id)}</div><div class="muted">${order.date ? new Date(order.date).toLocaleString('en-PK') : 'Date unavailable'}</div></div></section>
    <section class="details"><div><b>Customer</b><p>${safe(order.name || 'Customer')}</p><p>${safe(order.email || '')}</p><p>${safe(order.phone || '')}</p></div><div><b>Delivery address</b><p>${safe(order.address || '')}</p><p>${safe([order.city, order.postalCode].filter(Boolean).join(', '))}</p><p>${safe(order.paymentMethod || 'Payment method not specified')}</p></div></section>
    <table><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody>${rows || '<tr><td>Order details unavailable</td><td>—</td></tr>'}</tbody></table>
    <section class="totals"><div><span>Subtotal</span><b>${money(order.subtotal)}</b></div><div><span>Discount${order.coupon ? ` (${safe(order.coupon)})` : ''}</span><b>−${money(order.discount)}</b></div><div class="grand"><span>Total</span><b>${money(order.total)}</b></div></section>
    <footer class="footer"><strong>Gul Muhammad Shoemakers</strong>We appreciate your order. Keep this receipt for your records.</footer><button class="print" onclick="window.print()">Download / Save as PDF</button></main></body></html>`;
    const receiptWindow = window.open('', '_blank', 'width=820,height=900');
    if (!receiptWindow) { window.alert('Please allow pop-ups for this site to download your receipt.'); return; }
    receiptWindow.document.open(); receiptWindow.document.write(html); receiptWindow.document.close();
  }
  return <button type="button" className="btn btn-light receipt-download" onClick={downloadReceipt}><Download size={15}/> Download receipt</button>;
}
