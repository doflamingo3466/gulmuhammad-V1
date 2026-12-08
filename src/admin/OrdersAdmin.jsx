import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { notify } from '../utils/notify';

const statuses = ['Pending', 'Confirmed', 'In Lasting', 'Shipped', 'Delivered', 'Cancelled'];
const money = value => `PKR ${Number(value || 0).toLocaleString('en-PK')}`;

export default function OrdersAdmin() {
  const { db, setDb } = useStore();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const selectedOrder = useMemo(
    () => db.orders.find(order => order.id === selectedOrderId),
    [db.orders, selectedOrderId],
  );

  function updateStatus(orderId, status) {
    setDb(current => {
      const target = current.orders.find(order => order.id === orderId);
      if (!target) return current;
      const wasCancelled = String(target.status || '').toLowerCase() === 'cancelled';
      const willCancel = String(status).toLowerCase() === 'cancelled';
      let products = current.products;
      let stockRestored = Boolean(target.stockRestored);
      let stockDeducted = target.stockDeducted !== false;
      if (willCancel && !wasCancelled && stockDeducted && !stockRestored) {
        products = products.map(product => {
          const qty = (target.items || [])
            .filter(item => item.id === product.id)
            .reduce((sum, item) => sum + Number(item.qty || 1), 0);
          return qty
            ? { ...product, stock: Math.max(0, Number(product.stock || 0) + qty) }
            : product;
        });
        stockRestored = true;
      }
      if (wasCancelled && !willCancel && stockRestored) {
        const shortages = (target.items || []).filter(item => {
          const product = products.find(entry => entry.id === item.id);
          return !product || Number(product.stock || 0) < Number(item.qty || 1);
        });
        if (shortages.length) {
          notify('Cannot reopen this order: there is not enough stock available.', 'error');
          return current;
        }
        products = products.map(product => {
          const qty = (target.items || [])
            .filter(item => item.id === product.id)
            .reduce((sum, item) => sum + Number(item.qty || 1), 0);
          return qty
            ? { ...product, stock: Math.max(0, Number(product.stock || 0) - qty) }
            : product;
        });
        stockRestored = false;
        stockDeducted = true;
      }
      return {
        ...current,
        products,
        orders: current.orders.map(order =>
          order.id === orderId ? { ...order, status, stockRestored, stockDeducted } : order,
        ),
      };
    });
  }
  function updatePayment(orderId, paymentStatus) {
    setDb(current => ({
      ...current,
      orders: current.orders.map(order =>
        order.id === orderId ? { ...order, paymentStatus } : order,
      ),
    }));
  }

  return (
    <div className="admin-content">
      <div className="admin-page-title">
        <div>
          <h1>Customer Orders</h1>
          <p>Open an order to review the complete customer and delivery information.</p>
        </div>
      </div>
      <section className="admin-panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>DELIVERY</th>
                <th>TOTAL</th>
                <th>STATUS</th>
                <th>ORDER DETAILS</th>
              </tr>
            </thead>
            <tbody>
              {db.orders.map(order => (
                <tr key={order.id}>
                  <td>
                    <b>{order.id}</b>
                    <small className="cell-sub">
                      {order.date ? new Date(order.date).toLocaleDateString() : '—'}
                    </small>
                  </td>
                  <td>
                    <b>{order.name || '—'}</b>
                    <small className="cell-sub">{order.email || '—'}</small>
                  </td>
                  <td>{[order.city, order.postalCode].filter(Boolean).join(' · ') || '—'}</td>
                  <td>{money(order.total)}</td>
                  <td>
                    <select
                      aria-label={`Status for ${order.id}`}
                      value={order.status || 'Pending'}
                      onChange={event => updateStatus(order.id, event.target.value)}
                    >
                      {statuses.map(status => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="admin-order-actions">
                      <button
                        className="order-detail-button"
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                      >
                        View details ↗
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!db.orders.length && <p className="admin-empty">No orders have been placed yet.</p>}
      </section>

      {selectedOrder && (
        <div
          className="order-modal-backdrop"
          role="presentation"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setSelectedOrderId(null);
          }}
        >
          <section
            className="order-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-title"
          >
            <header className="order-detail-header">
              <div>
                <small>ORDER DETAILS</small>
                <h2 id="order-detail-title">{selectedOrder.id}</h2>
                <p>
                  {selectedOrder.date
                    ? new Date(selectedOrder.date).toLocaleString()
                    : 'Date unavailable'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close order details"
                onClick={() => setSelectedOrderId(null)}
              >
                ×
              </button>
            </header>
            <div className="order-detail-grid">
              <section>
                <h3>Customer information</h3>
                <dl>
                  <dt>Full name</dt>
                  <dd>{selectedOrder.name || 'Not provided'}</dd>
                  <dt>Email address</dt>
                  <dd>{selectedOrder.email || 'Not provided'}</dd>
                  <dt>Phone number</dt>
                  <dd>{selectedOrder.phone || 'Not provided'}</dd>
                </dl>
              </section>
              <section>
                <h3>Delivery address</h3>
                <dl>
                  <dt>Street address</dt>
                  <dd>{selectedOrder.address || 'Not provided'}</dd>
                  <dt>City</dt>
                  <dd>{selectedOrder.city || 'Not provided'}</dd>
                  <dt>Postal code</dt>
                  <dd>{selectedOrder.postalCode || 'Not provided'}</dd>
                  <dt>Payment method</dt>
                  <dd>{selectedOrder.paymentMethod || 'Not specified'}</dd>
                  <dt>Payment status</dt>
                  <dd>
                    {selectedOrder.paymentStatus ||
                      (selectedOrder.paymentMethod === 'Cash on Delivery'
                        ? 'Due on delivery'
                        : 'Awaiting payment')}
                  </dd>
                </dl>
              </section>
            </div>
            <section className="order-detail-items">
              <h3>Items ordered</h3>
              {(selectedOrder.items || []).map((item, index) => (
                <article key={`${item.id || item.name}-${item.size || 'na'}-${index}`}>
                  <img src={item.image} alt={item.name || 'Product'} />
                  <div>
                    <b>{item.name || 'Product'}</b>
                    <small>
                      Size: {item.size || 'Not specified'} · Quantity: {item.qty || 1}
                    </small>
                    <small>
                      {item.department || ''}
                      {item.subcategory ? ` / ${item.subcategory}` : ''}
                    </small>
                  </div>
                  <strong>{money(Number(item.price || 0) * Number(item.qty || 1))}</strong>
                </article>
              ))}
              {(!selectedOrder.items || !selectedOrder.items.length) && (
                <p>No item breakdown was saved for this older order.</p>
              )}
            </section>
            <section className="order-detail-total">
              <div>
                <span>Subtotal</span>
                <b>{money(selectedOrder.subtotal)}</b>
              </div>
              <div>
                <span>Coupon</span>
                <b>{selectedOrder.coupon || '—'}</b>
              </div>
              <div>
                <span>Discount</span>
                <b>−{money(selectedOrder.discount)}</b>
              </div>
              <div className="grand-total">
                <span>Order total</span>
                <b>{money(selectedOrder.total)}</b>
              </div>
              <div className="order-status-editor">
                <label htmlFor="detail-order-status">Order status</label>
                <select
                  id="detail-order-status"
                  value={selectedOrder.status || 'Pending'}
                  onChange={event => updateStatus(selectedOrder.id, event.target.value)}
                >
                  {statuses.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
                <label htmlFor="detail-payment-status">Payment status</label>
                <select
                  id="detail-payment-status"
                  value={
                    selectedOrder.paymentStatus ||
                    (selectedOrder.paymentMethod === 'Cash on Delivery'
                      ? 'Due on delivery'
                      : 'Awaiting payment')
                  }
                  onChange={event => updatePayment(selectedOrder.id, event.target.value)}
                >
                  <option>Awaiting payment</option>
                  <option>Paid</option>
                  <option>Due on delivery</option>
                  <option>Refunded</option>
                </select>
              </div>
            </section>
            <footer>
              <button
                className="btn btn-dark"
                type="button"
                onClick={() => setSelectedOrderId(null)}
              >
                Close details
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
