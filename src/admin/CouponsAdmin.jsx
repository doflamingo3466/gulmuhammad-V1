import { useState } from 'react';
import { useStore } from '../context/StoreContext';
export default function CouponsAdmin() {
  const { db, setDb } = useStore();
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(15);
  const [error, setError] = useState('');
  function addCoupon(event) {
    event.preventDefault();
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode) return;
    if (db.coupons.some(coupon => coupon.code.toUpperCase() === normalizedCode)) {
      setError('A coupon with this code already exists.');
      return;
    }
    setDb({
      ...db,
      coupons: [...db.coupons, { code: normalizedCode, discount: Number(discount), active: true }],
    });
    setCode('');
    setError('');
  }
  function toggleCoupon(codeToToggle) {
    setDb({
      ...db,
      coupons: db.coupons.map(coupon =>
        coupon.code === codeToToggle ? { ...coupon, active: !coupon.active } : coupon,
      ),
    });
  }
  function deleteCoupon(codeToDelete) {
    setDb({ ...db, coupons: db.coupons.filter(coupon => coupon.code !== codeToDelete) });
  }
  return (
    <div className="admin-content">
      <div className="admin-page-title">
        <div>
          <h1>Coupons & Promotions</h1>
          <p>Manage discount codes and the announcement ribbon shown in the storefront.</p>
        </div>
      </div>

      <section className="admin-form">
        <h2>Store announcement ribbon</h2>
        <label className="check-line">
          <input
            type="checkbox"
            checked={Boolean(db.ribbon?.active)}
            onChange={event =>
              setDb({ ...db, ribbon: { ...db.ribbon, active: event.target.checked } })
            }
          />
          Display promotional ribbon on storefront
        </label>
        <div className="admin-form-grid">
          <label className="span-2">
            Ribbon message
            <input
              value={db.ribbon?.text || ''}
              onChange={event =>
                setDb({ ...db, ribbon: { ...db.ribbon, text: event.target.value } })
              }
            />
          </label>
          <label>
            Ribbon coupon code
            <input
              value={db.ribbon?.code || ''}
              onChange={event =>
                setDb({ ...db, ribbon: { ...db.ribbon, code: event.target.value.toUpperCase() } })
              }
            />
          </label>
        </div>
      </section>

      <section className="admin-form">
        <h2>Create discount coupon</h2>
        <p className="form-hint">
          Customers can enter this code in their shopping bag. The discount is calculated before
          checkout.
        </p>
        <form className="coupon-create" onSubmit={addCoupon}>
          <label>
            Coupon code
            <input
              value={code}
              onChange={event => setCode(event.target.value)}
              placeholder="WELCOME15"
              required
            />
          </label>
          <label>
            Discount percentage
            <input
              type="number"
              min="1"
              max="90"
              value={discount}
              onChange={event => setDiscount(event.target.value)}
              required
            />
          </label>
          <button className="btn btn-dark" type="submit">
            Create coupon ↗
          </button>
        </form>
        {error && <p className="coupon-error">{error}</p>}
      </section>

      <section className="admin-panel table-panel">
        <div className="panel-heading">
          <h2>Discount codes</h2>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>CODE</th>
                <th>DISCOUNT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {db.coupons.map(coupon => (
                <tr key={coupon.code}>
                  <td>
                    <b>{coupon.code}</b>
                  </td>
                  <td>{coupon.discount}%</td>
                  <td>{coupon.active ? 'Active' : 'Paused'}</td>
                  <td>
                    <button className="table-action" onClick={() => toggleCoupon(coupon.code)}>
                      {coupon.active ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      className="table-action danger"
                      onClick={() => deleteCoupon(coupon.code)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
