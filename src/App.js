import React, { useState, useEffect } from 'react';
import './App.css';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  
  // Auth form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('student');
  const [regTeacherId, setRegTeacherId] = useState('');
  
  // Shared data states
  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Sir Asad', capacity: 3, acceptedGroups: 1 },
    { id: 2, name: 'Sir Ali', capacity: 3, acceptedGroups: 3 },
    { id: 3, name: 'Mam Zobia', capacity: 3, acceptedGroups: 2 },
  ]);
  const [groups, setGroups] = useState([]);
  const [comments, setComments] = useState([]);

  // Fake users data
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', email: 'admin@fyp.com', password: 'admin123', role: 'admin', teacherId: null },
    { id: 2, name: 'Asad Teacher', email: 'asad@fyp.com', password: 'teacher123', role: 'teacher', teacherId: 1 },
    { id: 3, name: 'Ali Teacher', email: 'ali@fyp.com', password: 'teacher123', role: 'teacher', teacherId: 2 },
    { id: 4, name: 'Zobia Teacher', email: 'zobia@fyp.com', password: 'teacher123', role: 'teacher', teacherId: 3 },
    { id: 5, name: 'John Student', email: 'student@fyp.com', password: 'student123', role: 'student', teacherId: null },
  ]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('fyp_users');
    const savedTeachers = localStorage.getItem('fyp_teachers');
    const savedGroups = localStorage.getItem('fyp_groups');
    const savedComments = localStorage.getItem('fyp_comments');
    
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedTeachers) setTeachers(JSON.parse(savedTeachers));
    if (savedGroups) setGroups(JSON.parse(savedGroups));
    if (savedComments) setComments(JSON.parse(savedComments));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('fyp_users', JSON.stringify(users));
    localStorage.setItem('fyp_teachers', JSON.stringify(teachers));
    localStorage.setItem('fyp_groups', JSON.stringify(groups));
    localStorage.setItem('fyp_comments', JSON.stringify(comments));
  }, [users, teachers, groups, comments]);

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      setLoginEmail('');
      setLoginPassword('');
    } else {
      alert('Invalid email or password!');
    }
  };

  // Register handler
  const handleRegister = (e) => {
    e.preventDefault();
    if (users.find(u => u.email === regEmail)) {
      alert('Email already exists!');
      return;
    }
    if (regRole === 'teacher' && !regTeacherId) {
      alert('Please select a teacher profile');
      return;
    }
    const newUser = {
      id: Date.now(),
      name: regName,
      email: regEmail,
      password: regPassword,
      role: regRole,
      teacherId: regRole === 'teacher' ? parseInt(regTeacherId) : null,
    };
    setUsers([...users, newUser]);
    alert('Registration successful! Please login.');
    setShowRegister(false);
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setRegRole('student');
    setRegTeacherId('');
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // Shared business logic functions
  const submitProposal = (teacherId, title) => {
    if (!title.trim()) {
      alert('Please enter a project title');
      return false;
    }
    const newGroup = {
      id: Date.now(),
      teacherId,
      title: title.trim(),
      status: 'pending',
      studentId: currentUser.id,
      studentName: currentUser.name,
      createdAt: new Date().toISOString(),
    };
    setGroups([...groups, newGroup]);
    return true;
  };

  const acceptProposal = (teacherId, groupId) => {
    const teacher = teachers.find(t => t.id === teacherId);
    if (!teacher || teacher.acceptedGroups >= teacher.capacity) {
      alert('❌ Teacher capacity full! Cannot accept more groups.');
      return false;
    }
    setTeachers(prev =>
      prev.map(t =>
        t.id === teacherId ? { ...t, acceptedGroups: t.acceptedGroups + 1 } : t
      )
    );
    setGroups(prev =>
      prev.map(g => (g.id === groupId ? { ...g, status: 'accepted' } : g))
    );
    alert('✅ Proposal accepted successfully!');
    return true;
  };

  const addComment = (groupId, text, userRole) => {
    if (!text.trim()) {
      alert('Please enter a comment');
      return false;
    }
    const newComment = {
      id: Date.now(),
      groupId,
      text: text.trim(),
      userRole,
      userName: currentUser.name,
      timestamp: new Date().toISOString(),
    };
    setComments([...comments, newComment]);
    return true;
  };

  const getCommentsForGroup = (groupId) => {
    return comments.filter(c => c.groupId === groupId);
  };

  // Login/Register Screen
  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>🌿 FYP Manager</h1>
            <p>Final Year Project Management System</p>
          </div>
          
          {!showRegister ? (
            <form onSubmit={handleLogin}>
              <h2>Login to your account</h2>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className="auth-btn">Login</button>
              <p className="auth-switch">
                Don't have an account?{' '}
                <button type="button" onClick={() => setShowRegister(true)}>
                  Register here
                </button>
              </p>
              <div className="demo-credentials">
                <p><strong>Demo Credentials:</strong></p>
                <p>📧 admin@fyp.com / admin123 (Admin)</p>
                <p>📧 asad@fyp.com / teacher123 (Teacher - Asad)</p>
                <p>📧 ali@fyp.com / teacher123 (Teacher - Ali)</p>
                <p>📧 zobia@fyp.com / teacher123 (Teacher - Zobia)</p>
                <p>📧 student@fyp.com / student123 (Student)</p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <h2>Create New Account</h2>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={regRole} onChange={(e) => setRegRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {regRole === 'teacher' && (
                <div className="form-group">
                  <label>Select Teacher Profile</label>
                  <select value={regTeacherId} onChange={(e) => setRegTeacherId(e.target.value)} required>
                    <option value="">-- Select Teacher --</option>
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.acceptedGroups}/{t.capacity} slots)
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <button type="submit" className="auth-btn">Register</button>
              <p className="auth-switch">
                Already have an account?{' '}
                <button type="button" onClick={() => setShowRegister(false)}>
                  Login here
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Render appropriate dashboard based on role
  if (currentUser.role === 'admin') {
    return (
      <AdminDashboard
        currentUser={currentUser}
        teachers={teachers}
        groups={groups}
        comments={comments}
        users={users}
        getCommentsForGroup={getCommentsForGroup}
        handleLogout={handleLogout}
      />
    );
  }

  if (currentUser.role === 'teacher') {
    return (
      <TeacherDashboard
        currentUser={currentUser}
        teachers={teachers}
        groups={groups}
        acceptProposal={acceptProposal}
        addComment={addComment}
        getCommentsForGroup={getCommentsForGroup}
        handleLogout={handleLogout}
      />
    );
  }

  if (currentUser.role === 'student') {
    return (
      <StudentDashboard
        currentUser={currentUser}
        teachers={teachers}
        groups={groups}
        submitProposal={submitProposal}
        addComment={addComment}
        getCommentsForGroup={getCommentsForGroup}
        handleLogout={handleLogout}
      />
    );
  }

  return null;
}

export default App;