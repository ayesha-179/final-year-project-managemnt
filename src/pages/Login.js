import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.success) {
      alert(res.msg);
      return;
    }
    navigate(`/${res.user.role}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌿 FYP Manager</h1>
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p style={styles.switch}>
          No account? <a href="/register" style={styles.link}>Register</a>
        </p>
        <p style={styles.demo}>
          Demo: admin@fyp.com / admin123 (Admin)<br/>
          ahmed@fyp.com / 123 (Teacher)
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#fafaf8' },
  card: { background: '#fff', padding: 32, borderRadius: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.05)', width: '100%', maxWidth: 420 },
  title: { textAlign: 'center', marginBottom: 24, fontSize: 28, fontWeight: 600 },
  field: { marginBottom: 16 },
  label: { display: 'block', marginBottom: 6, fontWeight: 500, color: '#5b6e5b' },
  input: { width: '100%', padding: 10, border: '1px solid #e2e6df', borderRadius: 8, fontSize: 16 },
  button: { width: '100%', padding: 12, background: '#6b8f6b', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  switch: { textAlign: 'center', marginTop: 20 },
  link: { color: '#6b8f6b', textDecoration: 'none' },
  demo: { marginTop: 20, fontSize: 12, color: '#5b6e5b', textAlign: 'center' }
};