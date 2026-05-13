import React from 'react';

export default function AdminDashboard({ currentUser, teachers, groups, comments, users, getCommentsForGroup, handleLogout }) {
  const totalStudents = users.filter(u => u.role === 'student').length;
  const totalTeachers = teachers.length;
  const totalGroups = groups.length;
  const pendingCount = groups.filter(g => g.status === 'pending').length;
  const acceptedCount = groups.filter(g => g.status === 'accepted').length;
  const totalComments = comments.length;

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">📊 Admin Dashboard</h1>
          <p className="welcome-text">Welcome back, {currentUser.name}!</p>
        </div>
        <button className="change-role-btn" onClick={handleLogout}>
          Logout →
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-emoji">👨‍🏫</div>
          <div className="stat-info">
            <h3>Teachers</h3>
            <p className="stat-number">{totalTeachers}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-emoji">🎓</div>
          <div className="stat-info">
            <h3>Students</h3>
            <p className="stat-number">{totalStudents}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-emoji">📁</div>
          <div className="stat-info">
            <h3>Submissions</h3>
            <p className="stat-number">{totalGroups}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-emoji">💬</div>
          <div className="stat-info">
            <h3>Comments</h3>
            <p className="stat-number">{totalComments}</p>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h3>📊 System Overview</h3>
        <div className="overview-stats">
          <div className="overview-item">
            <span>Pending Approvals:</span>
            <strong className="pending-count">{pendingCount}</strong>
          </div>
          <div className="overview-item">
            <span>Accepted Projects:</span>
            <strong className="accepted-count">{acceptedCount}</strong>
          </div>
          <div className="overview-item">
            <span>Total Capacity Used:</span>
            <strong>{teachers.reduce((sum, t) => sum + t.acceptedGroups, 0)} / {teachers.reduce((sum, t) => sum + t.capacity, 0)}</strong>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h3>👨‍🏫 Teacher Capacity Report</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Teacher Name</th>
              <th>Total Capacity</th>
              <th>Accepted Groups</th>
              <th>Slots Available</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map(t => (
              <tr key={t.id}>
                <td><strong>{t.name}</strong></td>
                <td>{t.capacity}</td>
                <td>{t.acceptedGroups}</td>
                <td>{t.capacity - t.acceptedGroups}</td>
                <td>
                  <span className={`status-badge ${t.acceptedGroups >= t.capacity ? 'pending' : 'accepted'}`}>
                    {t.acceptedGroups >= t.capacity ? 'Full' : 'Available'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-card">
        <h3>📝 All Submissions</h3>
        {groups.length === 0 ? (
          <p className="no-data">No submissions yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Project Title</th>
                <th>Student</th>
                <th>Teacher Assigned</th>
                <th>Status</th>
                <th>Comments</th>
              </tr>
            </thead>
            <tbody>
              {groups.map(g => {
                const teacher = teachers.find(t => t.id === g.teacherId);
                const commentCount = getCommentsForGroup(g.id).length;
                return (
                  <tr key={g.id}>
                    <td>{g.title}</td>
                    <td>{g.studentName}</td>
                    <td>{teacher?.name}</td>
                    <td>
                      <span className={`status-badge ${g.status}`}>
                        {g.status === 'pending' ? '⏳ Pending' : '✅ Accepted'}
                      </span>
                    </td>
                    <td>💬 {commentCount}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}