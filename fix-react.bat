@echo off
echo Creating all missing React files...

REM Create folders
mkdir src\styles src\context src\routes src\pages\auth src\pages\student src\pages\teacher src\pages\admin 2>nul

REM ========== INDEX.JS ==========
(
echo import React from 'react';
echo import ReactDOM from 'react-dom/client';
echo import './styles/global.css';
echo import App from './App';
echo import AppProvider from './context/AppContext';
echo.
echo const root = ReactDOM.createRoot(document.getElementById('root'));
echo root.render^(
echo   ^<React.StrictMode^>
echo     ^<AppProvider^>
echo       ^<App /^>
echo     ^</AppProvider^>
echo   ^</React.StrictMode^>
echo ^);
) > src\index.js

REM ========== APP.JS ==========
(
echo import { BrowserRouter } from 'react-router-dom';
echo import AppRoutes from './routes/AppRoutes';
echo.
echo function App^(^) {
echo   return ^(
echo     ^<BrowserRouter^>
echo       ^<AppRoutes /^>
echo     ^</BrowserRouter^>
echo   ^);
echo }
echo.
echo export default App;
) > src\App.js

REM ========== GLOBAL.CSS ==========
(
echo :root {
echo   --bg: #fafaf8;
echo   --card: #ffffff;
echo   --text: #1e2a1e;
echo   --muted: #5b6e5b;
echo   --primary: #6b8f6b;
echo   --border: #e2e6df;
echo }
echo body {
echo   margin: 0;
echo   font-family: system-ui, sans-serif;
echo   background: var(--bg);
echo   color: var(--text);
echo }
echo .main-container {
echo   max-width: 1280px;
echo   margin: 0 auto;
echo   padding: 2rem 1.5rem;
echo }
echo .card {
echo   background: var(--card);
echo   border: 1px solid var(--border);
echo   border-radius: 1rem;
echo   padding: 1.25rem;
echo   margin-bottom: 1rem;
echo }
echo button {
echo   padding: 0.55rem 1.2rem;
echo   border-radius: 0.5rem;
echo   border: none;
echo   font-weight: 500;
echo   cursor: pointer;
echo   background: var(--primary);
echo   color: white;
echo }
echo button.secondary {
echo   background: var(--secondary);
echo   color: var(--text);
echo }
echo input, select {
echo   width: 100%%;
echo   padding: 0.7rem 1rem;
echo   border: 1px solid var(--border);
echo   border-radius: 0.6rem;
echo   margin: 0.3rem 0 0.8rem;
echo }
echo .badge {
echo   display: inline-block;
echo   padding: 0.2rem 0.7rem;
echo   border-radius: 2rem;
echo   font-size: 0.7rem;
echo }
echo .badge.pending { background: #f0eee3; color: #6b5e3a; }
echo .badge.accepted { background: #e0f0e0; color: #2d5a2d; }
echo .text-muted { color: #5b6e5b; font-size: 0.8rem; }
echo .flex-between { display: flex; justify-content: space-between; align-items: center; }
) > src\styles\global.css

REM ========== APPCONTEXT.JS ==========
(
echo import { createContext, useState, useEffect } from 'react';
echo export const AppContext = createContext^(^);
echo const STORAGE_KEY = 'fyp_manager_data';
echo const DEFAULT_TEACHERS = [
echo   { id: 1, name: 'Prof. Ahmed', capacity: 3, acceptedGroups: 1 },
echo   { id: 2, name: 'Prof. Bilal', capacity: 3, acceptedGroups: 3 },
echo   { id: 3, name: 'Prof. Hamza', capacity: 3, acceptedGroups: 2 }
echo ];
echo const DEFAULT_USERS = [
echo   { id: 1, name: 'Admin', email: 'admin@fyp.com', password: 'admin123', role: 'admin', teacherId: null },
echo   { id: 2, name: 'Ahmed Teacher', email: 'ahmed@fyp.com', password: '123', role: 'teacher', teacherId: 1 },
echo   { id: 3, name: 'Bilal Teacher', email: 'bilal@fyp.com', password: '123', role: 'teacher', teacherId: 2 },
echo   { id: 4, name: 'Hamza Teacher', email: 'hamza@fyp.com', password: '123', role: 'teacher', teacherId: 3 }
echo ];
echo export default function AppProvider^({ children }) {
echo   const [teachers, setTeachers] = useState^([]^);
echo   const [groups, setGroups] = useState^([]^);
echo   const [users, setUsers] = useState^([]^);
echo   const [currentUser, setCurrentUser] = useState^(null^);
echo   useEffect^(() => {
echo     const raw = localStorage.getItem^(STORAGE_KEY^);
echo     if ^(raw^) {
echo       const data = JSON.parse^(raw^);
echo       setTeachers^(data.teachers ^|^| DEFAULT_TEACHERS^);
echo       setGroups^(data.groups ^|^| []^);
echo       setUsers^(data.users ^|^| DEFAULT_USERS^);
echo       setCurrentUser^(data.currentUser ^|^| null^);
echo     } else {
echo       setTeachers^(DEFAULT_TEACHERS^);
echo       setUsers^(DEFAULT_USERS^);
echo     }
echo   }, []^);
echo   useEffect^(() => {
echo     localStorage.setItem^(STORAGE_KEY, JSON.stringify^({ teachers, groups, users, currentUser }^)^);
echo   }, [teachers, groups, users, currentUser]^);
echo   const login = ^(email, password^) => {
echo     const user = users.find^(u => u.email === email ^&^& u.password === password^);
echo     if ^(user^) { setCurrentUser^(user^); return { success: true, user }; }
echo     return { success: false, msg: 'Invalid credentials' };
echo   };
echo   const register = ^(name, email, password, role, teacherId = null^) => {
echo     if ^(users.find^(u => u.email === email^)^) return { success: false, msg: 'Email exists' };
echo     if ^(role === 'teacher' ^&^& !teacherId^) return { success: false, msg: 'Select teacher profile' };
echo     const newUser = { id: Date.now^(^), name, email, password, role, teacherId: role === 'teacher' ? teacherId : null };
echo     setUsers^(prev => [...prev, newUser]^);
echo     return { success: true, msg: 'Registered! Please login.' };
echo   };
echo   const logout = ^(^) => setCurrentUser^(null^);
echo   const submitProposal = ^(teacherId, title, studentId^) => {
echo     if ^(!title.trim^(^)^) return false;
echo     setGroups^(prev => [...prev, { id: Date.now^(^), teacherId, title: title.trim^(^), status: 'pending', studentId }]^);
echo     return true;
echo   };
echo   const acceptProposal = ^(teacherId, groupId^) => {
echo     const teacher = teachers.find^(t => t.id === teacherId^);
echo     if ^(!teacher ^|^| teacher.acceptedGroups >= teacher.capacity^) { alert^('Capacity full'^); return false; }
echo     setTeachers^(prev => prev.map^(t => t.id === teacherId ? { ...t, acceptedGroups: t.acceptedGroups + 1 } : t^)^);
echo     setGroups^(prev => prev.map^(g => g.id === groupId ? { ...g, status: 'accepted' } : g^)^);
echo     return true;
echo   };
echo   return ^(
echo     ^<AppContext.Provider value={{ teachers, groups, users, currentUser, login, register, logout, submitProposal, acceptProposal }}^>
echo       {children}
echo     ^</AppContext.Provider^>
echo   ^);
echo }
) > src\context\AppContext.js

REM ========== APP ROUTES ==========
(
echo import { Routes, Route, Navigate } from 'react-router-dom';
echo import { useContext } from 'react';
echo import { AppContext } from '../context/AppContext';
echo import Login from '../pages/auth/Login';
echo import Register from '../pages/auth/Register';
echo import StudentDashboard from '../pages/student/StudentDashboard';
echo import TeacherDashboard from '../pages/teacher/TeacherDashboard';
echo import AdminDashboard from '../pages/admin/AdminDashboard';
echo import SubmissionPage from '../pages/student/SubmissionPage';
echo.
echo function ProtectedRoute^({ children, allowedRoles }) {
echo   const { currentUser } = useContext^(AppContext^);
echo   if ^(!currentUser^) return ^<Navigate to="/" replace /^>;
echo   if ^(!allowedRoles.includes^(currentUser.role^)^) return ^<Navigate to="/" replace /^>;
echo   return children;
echo }
echo.
echo export default function AppRoutes^(^) {
echo   return ^(
echo     ^<Routes^>
echo       ^<Route path="/" element={^<Login /^>} /^>
echo       ^<Route path="/register" element={^<Register /^>} /^>
echo       ^<Route path="/student" element={^<ProtectedRoute allowedRoles={['student']}^>^<StudentDashboard /^>^</ProtectedRoute^>} /^>
echo       ^<Route path="/teacher" element={^<ProtectedRoute allowedRoles={['teacher']}^>^<TeacherDashboard /^>^</ProtectedRoute^>} /^>
echo       ^<Route path="/admin" element={^<ProtectedRoute allowedRoles={['admin']}^>^<AdminDashboard /^>^</ProtectedRoute^>} /^>
echo       ^<Route path="/submit/:teacherId" element={^<ProtectedRoute allowedRoles={['student']}^>^<SubmissionPage /^>^</ProtectedRoute^>} /^>
echo     ^</Routes^>
echo   ^);
echo }
) > src\routes\AppRoutes.js

REM ========== LOGIN PAGE ==========
(
echo import { useState, useContext } from 'react';
echo import { useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function Login^(^) {
echo   const [email, setEmail] = useState^(''^);
echo   const [password, setPassword] = useState^(''^);
echo   const { login } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const handleSubmit = ^(^) => {
echo     const res = login^(email, password^);
echo     if ^(!res.success^) alert^(res.msg^);
echo     else navigate^(`/${res.user.role}`^);
echo   };
echo   return ^(
echo     ^<div className="main-container" style={{ maxWidth: '480px', margin: '0 auto' }}^>
echo       ^<div className="card"^>
echo         ^<h2^>🌿 FYP Manager^</h2^>
echo         ^<input placeholder="Email" value={email} onChange={e =^> setEmail^(e.target.value^)} /^>
echo         ^<input type="password" placeholder="Password" value={password} onChange={e =^> setPassword^(e.target.value^)} /^>
echo         ^<button onClick={handleSubmit}^>Login^</button^>
echo         ^<p className="text-muted"^>Demo: admin@fyp.com / admin123^<br /^>ahmed@fyp.com / 123^</p^>
echo         ^<a href="/register"^>Register^</a^>
echo       ^</div^>
echo     ^</div^>
echo   ^);
echo }
) > src\pages\auth\Login.js

REM ========== REGISTER PAGE ==========
(
echo import { useState, useContext } from 'react';
echo import { useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function Register^(^) {
echo   const [name, setName] = useState^(''^);
echo   const [email, setEmail] = useState^(''^);
echo   const [password, setPassword] = useState^(''^);
echo   const [role, setRole] = useState^('student'^);
echo   const [teacherId, setTeacherId] = useState^(''^);
echo   const { teachers, register } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const handleRegister = ^(^) => {
echo     const res = register^(name, email, password, role, role === 'teacher' ? parseInt^(teacherId^) : null^);
echo     alert^(res.msg^);
echo     if ^(res.success^) navigate^('/'^);
echo   };
echo   return ^(
echo     ^<div className="main-container" style={{ maxWidth: '500px', margin: '0 auto' }}^>
echo       ^<div className="card"^>
echo         ^<h2^>Create Account^</h2^>
echo         ^<input placeholder="Full Name" value={name} onChange={e =^> setName^(e.target.value^)} /^>
echo         ^<input placeholder="Email" value={email} onChange={e =^> setEmail^(e.target.value^)} /^>
echo         ^<input type="password" placeholder="Password" value={password} onChange={e =^> setPassword^(e.target.value^)} /^>
echo         ^<select value={role} onChange={e =^> setRole^(e.target.value^)}^>
echo           ^<option value="student"^>Student^</option^>
echo           ^<option value="teacher"^>Teacher^</option^>
echo           ^<option value="admin"^>Admin^</option^>
echo         ^</select^>
echo         {role === 'teacher' ^&^& ^(
echo           ^<select value={teacherId} onChange={e =^> setTeacherId^(e.target.value^)}^>
echo             ^<option value=""^>Select teacher^</option^>
echo             {teachers.map^(t =^> ^<option key={t.id} value={t.id}^>{t.name} (slots: {t.capacity - t.acceptedGroups})^</option^>^)}
echo           ^</select^>
echo         ^)}
echo         ^<button onClick={handleRegister}^>Register^</button^>
echo         ^<a href="/"^>Login^</a^>
echo       ^</div^>
echo     ^</div^>
echo   ^);
echo }
) > src\pages\auth\Register.js

REM ========== STUDENT DASHBOARD ==========
(
echo import { useContext } from 'react';
echo import { useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function StudentDashboard^(^) {
echo   const { teachers, groups, currentUser, logout } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const myGroups = groups.filter^(g =^> g.studentId === currentUser.id^);
echo   return ^(
echo     ^<div className="main-container"^>
echo       ^<div className="flex-between"^>
echo         ^<h1^>Student Dashboard^</h1^>
echo         ^<button onClick={() => { logout^(^); navigate^('/'^); }}^>Logout^</button^>
echo       ^</div^>
echo       ^<h2^>Available Teachers^</h2^>
echo       {teachers.map^(t =^> ^(
echo         ^<div className="card" key={t.id}^>
echo           ^<div className="flex-between"^>
echo             ^<h3^>{t.name}^</h3^>
echo             ^<span^>{t.acceptedGroups}/{t.capacity}^</span^>
echo           ^</div^>
echo           ^<button disabled={t.acceptedGroups >= t.capacity} onClick={() =^> navigate^(`/submit/${t.id}`^)}^>
echo             {t.acceptedGroups >= t.capacity ? 'Full' : 'Submit Proposal'}
echo           ^</button^>
echo         ^</div^>
echo       ^)^)}
echo       ^<h2^>My Proposals^</h2^>
echo       {myGroups.length === 0 ^&^& ^<div className="card"^>No proposals yet.^</div^>}
echo       {myGroups.map^(g =^> ^(
echo         ^<div className="card" key={g.id}^>
echo           ^<div className="flex-between"^>
echo             ^<strong^>{g.title}^</strong^>
echo             ^<span className={\`badge ${g.status}\`}^>{g.status}^</span^>
echo           ^</div^>
echo           ^<p className="text-muted"^>Teacher: {teachers.find^(t =^> t.id === g.teacherId^)?.name}^</p^>
echo         ^</div^>
echo       ^)^)}
echo     ^</div^>
echo   ^);
echo }
) > src\pages\student\StudentDashboard.js

REM ========== SUBMISSION PAGE ==========
(
echo import { useState, useContext } from 'react';
echo import { useParams, useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function SubmissionPage^(^) {
echo   const { teacherId } = useParams^(^);
echo   const { submitProposal, currentUser } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const [title, setTitle] = useState^(''^);
echo   const handleSubmit = ^(^) => {
echo     if ^(submitProposal^(parseInt^(teacherId^), title, currentUser.id^)^) {
echo       alert^('Proposal submitted!'^);
echo       navigate^('/student'^);
echo     } else alert^('Enter a title'^);
echo   };
echo   return ^(
echo     ^<div className="main-container"^>
echo       ^<div className="card"^>
echo         ^<h2^>Submit Project^</h2^>
echo         ^<input placeholder="Title" value={title} onChange={e =^> setTitle^(e.target.value^)} /^>
echo         ^<button onClick={handleSubmit}^>Submit^</button^>
echo         ^<button className="secondary" onClick={() =^> navigate^('/student'^)}^>Cancel^</button^>
echo       ^</div^>
echo     ^</div^>
echo   ^);
echo }
) > src\pages\student\SubmissionPage.js

REM ========== TEACHER DASHBOARD ==========
(
echo import { useContext } from 'react';
echo import { useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function TeacherDashboard^(^) {
echo   const { teachers, groups, currentUser, acceptProposal, logout } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const teacher = teachers.find^(t =^> t.id === currentUser.teacherId^);
echo   if ^(!teacher^) return ^<div className="main-container"^>Error: No teacher profile^</div^>;
echo   const pending = groups.filter^(g =^> g.teacherId === teacher.id ^&^& g.status === 'pending'^);
echo   const accepted = groups.filter^(g =^> g.teacherId === teacher.id ^&^& g.status === 'accepted'^);
echo   return ^(
echo     ^<div className="main-container"^>
echo       ^<div className="flex-between"^>
echo         ^<h1^>Teacher Dashboard^</h1^>
echo         ^<button onClick={() =^> { logout^(^); navigate^('/'^); }}^>Logout^</button^>
echo       ^</div^>
echo       ^<div className="card"^>Your capacity: {teacher.acceptedGroups}/{teacher.capacity}^</div^>
echo       ^<h2^>Pending Submissions^</h2^>
echo       {pending.length === 0 ^&^& ^<div className="card"^>No pending proposals.^</div^>}
echo       {pending.map^(g =^> ^(
echo         ^<div className="card" key={g.id}^>
echo           ^<div className="flex-between"^>^<strong^>{g.title}^</strong^>^<span className="badge pending"^>pending^</span^>^</div^>
echo           ^<button onClick={() =^> acceptProposal^(teacher.id, g.id^)}^>Accept^</button^>
echo         ^</div^>
echo       ^)^)}
echo       ^<h2^>Accepted Groups^</h2^>
echo       {accepted.length === 0 ^&^& ^<div className="card"^>No accepted groups yet.^</div^>}
echo       {accepted.map^(g =^> ^(
echo         ^<div className="card" key={g.id}^>
echo           ^<div className="flex-between"^>^<strong^>{g.title}^</strong^>^<span className="badge accepted"^>accepted^</span^>^</div^>
echo         ^</div^>
echo       ^)^)}
echo     ^</div^>
echo   ^);
echo }
) > src\pages\teacher\TeacherDashboard.js

REM ========== ADMIN DASHBOARD ==========
(
echo import { useContext } from 'react';
echo import { useNavigate } from 'react-router-dom';
echo import { AppContext } from '../../context/AppContext';
echo.
echo export default function AdminDashboard^(^) {
echo   const { teachers, groups, users, logout } = useContext^(AppContext^);
echo   const navigate = useNavigate^(^);
echo   const totalStudents = users.filter^(u =^> u.role === 'student'^).length;
echo   const totalGroups = groups.length;
echo   const pendingCount = groups.filter^(g =^> g.status === 'pending'^).length;
echo   return ^(
echo     ^<div className="main-container"^>
echo       ^<div className="flex-between"^>
echo         ^<h1^>Admin Dashboard^</h1^>
echo         ^<button onClick={() =^> { logout^(^); navigate^('/'^); }}^>Logout^</button^>
echo       ^</div^>
echo       ^<div className="card"^>
echo         ^<h3^>System Overview^</h3^>
echo         ^<p^>Students: {totalStudents}^</p^>
echo         ^<p^>Teachers: {teachers.length}^</p^>
echo         ^<p^>Submissions: {totalGroups} (Pending: {pendingCount})^</p^>
echo       ^</div^>
echo       ^<div className="card"^>
echo         ^<h3^>Teacher Capacity^</h3^>
echo         ^<table style={{width:'100%'}}^>
echo           ^<thead^><tr>^<th^>Name^</th^><th^>Capacity^</th^><th^>Accepted^</th^><th^>Slots Left^</th^></tr></thead^>
echo           ^<tbody^>
echo             {teachers.map^(t =^> ^(
echo               ^<tr key={t.id}^>
echo                 ^<td^>{t.name}^</td^>
echo                 ^<td^>{t.capacity}^</td^>
echo                 ^<td^>{t.acceptedGroups}^</td^>
echo                 ^<td^>{t.capacity - t.acceptedGroups}^</td^>
echo               ^</tr^>
echo             ^)^)}
echo           ^</tbody^>
echo         ^</table^>
echo       ^</div^>
echo       ^<div className="card"^>
echo         ^<h3^>All Submissions^</h3^>
echo         {groups.length === 0 ^&^& ^<div^>No submissions yet.^</div^>}
echo         {groups.map^(g =^> ^(
echo           ^<div key={g.id} className="flex-between" style={{borderBottom:'1px solid #ddd', padding:'0.5rem 0'}}^>
echo             ^<span^>^<strong^>{g.title}^</strong^> – {teachers.find^(t =^> t.id === g.teacherId^)?.name}^</span^>
echo             ^<span className={\`badge ${g.status}\`}^>{g.status}^</span^>
echo           ^</div^>
echo         ^)^)}
echo       ^</div^>
echo     ^</div^>
echo   ^);
echo }
) > src\pages\admin\AdminDashboard.js

echo.
echo ==============================================
echo All files created successfully!
echo Now run:
echo   npm start
echo ==============================================