import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [teacherId, setTeacherId] = useState('');
  const { teachers, register } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = register(name, email, password, role, role === 'teacher' ? parseInt(teacherId) : null);
    alert(res.msg);
    if (res.success) navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={styles.select}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {role === 'teacher' && (
            <div style={styles.field}>
              <label style={styles.label}>Teacher Profile</label>
              <select value={teacherId} onChange={(e) => setTeacherId(e.target.value)} style={styles.select} required>
                <option value="">-- Select --</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.name} (slots: {t.acceptedGroups}/{t.capacity})</option>
                ))}
              </select>
            </div>
          )}
          <button type="submit" style={styles.button}>Register</button>
        </form>
        <p style={styles.switch}>
          Already have an account? <a href="/login" style={styles.link}>Login</a>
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
  select: { width: '100%', padding: 10, border: '1px solid #e2e6df', borderRadius: 8, fontSize: 16, background: 'white' },
  button: { width: '100%', padding: 12, background: '#8aa88a', color: '#1e2a1e', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  switch: { textAlign: 'center', marginTop: 20 },
  link: { color: '#6b8f6b', textDecoration: 'none' }
};