import { notify } from '../utils/notify';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
export default function AdminLogin() {
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState('');
  const { adminLogin } = useStore();
  const nav = useNavigate();
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <span className="eyebrow">GUL MUHAMMAD · SHOEMAKERS OPERATIONS</span>
        <h1>Admin Portal</h1>
        <p>Sign in to manage the digital flagship.</p>
        <form
          autoComplete="off"
          onSubmit={e => {
            e.preventDefault();
            if (email === 'admin@gulmuhammad.pk' && password === '34663466') {
              adminLogin({ name: 'Store Administrator', email, role: 'admin' });
              nav('/admin');
            } else notify('Invalid administrator credentials.', 'error');
          }}
        >
          <label className="ad">
            Email
            <input
              type="email"
              autoComplete="off"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>
          <label className="ad">
            Password
            <input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>
          <button className="btn btn-dark">Enter Admin ↗</button>
        </form>
        <small>Use your administrator account details to continue.</small>
      </div>
    </div>
  );
}
