import React, { useState } from 'react';

export default function TeacherDashboard({ currentUser, teachers, groups, acceptProposal, addComment, getCommentsForGroup, handleLogout }) {
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [viewDetailsGroup, setViewDetailsGroup] = useState(null);

  const teacherRecord = teachers.find(t => t.id === currentUser.teacherId);
  
  if (!teacherRecord) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Error: No teacher profile linked</h2>
          <button onClick={handleLogout}>Go Back</button>
        </div>
      </div>
    );
  }

  const myPending = groups.filter(g => g.teacherId === teacherRecord.id && g.status === 'pending');
  const myAccepted = groups.filter(g => g.teacherId === teacherRecord.id && g.status === 'accepted');

  const handleAddComment = () => {
    if (addComment(selectedGroup.id, commentText, 'teacher')) {
      setShowCommentModal(false);
      setCommentText('');
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">👨‍🏫 Teacher Dashboard</h1>
          <p className="welcome-text">Welcome back, {currentUser.name} ({teacherRecord.name})</p>
        </div>
        <button className="change-role-btn" onClick={handleLogout}>
          Logout →
        </button>
      </div>

      <div className="capacity-card">
        <div className="capacity-info">
          <span>📊 Your Capacity</span>
          <strong>{teacherRecord.acceptedGroups} / {teacherRecord.capacity} groups accepted</strong>
        </div>
        <div className="capacity-bar">
          <div 
            className="capacity-fill" 
            style={{ width: `${(teacherRecord.acceptedGroups / teacherRecord.capacity) * 100}%` }}
          ></div>
        </div>
      </div>

      <h2 className="section-title">⏳ Pending Submissions</h2>
      {myPending.length === 0 ? (
        <div className="empty-state">
          <p>No pending submissions. Great job staying on top of things!</p>
        </div>
      ) : (
        <div className="proposals-list">
          {myPending.map(group => (
            <div key={group.id} className="proposal-card">
              <h4>{group.title}</h4>
              <p className="proposal-teacher">Student: {group.studentName}</p>
              <p className="proposal-date">Submitted: {new Date(group.createdAt).toLocaleDateString()}</p>
              <div className="proposal-actions">
                <button 
                  className="view-details-btn"
                  onClick={() => setViewDetailsGroup(group)}
                >
                  View Details
                </button>
                <button 
                  className="accept-btn"
                  onClick={() => acceptProposal(teacherRecord.id, group.id)}
                >
                  ✅ Accept Proposal
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="section-title">✅ Accepted Groups</h2>
      {myAccepted.length === 0 ? (
        <div className="empty-state">
          <p>No accepted groups yet. Start accepting proposals!</p>
        </div>
      ) : (
        <div className="proposals-list">
          {myAccepted.map(group => (
            <div key={group.id} className="proposal-card accepted">
              <div className="proposal-header">
                <h4>{group.title}</h4>
                <span className="accepted-badge">✅ Accepted</span>
              </div>
              <p className="proposal-teacher">Student: {group.studentName}</p>
              <button 
                className="view-details-btn"
                onClick={() => setViewDetailsGroup(group)}
              >
                View Details & Comments →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* View Details Modal */}
      {viewDetailsGroup && (
        <div className="modal-overlay" onClick={() => setViewDetailsGroup(null)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <h2>Project Details</h2>
            <h3>{viewDetailsGroup.title}</h3>
            <p>Student: {viewDetailsGroup.studentName}</p>
            <p>Status: <span className={`status-badge ${viewDetailsGroup.status}`}>{viewDetailsGroup.status}</span></p>
            <p>Submitted: {new Date(viewDetailsGroup.createdAt).toLocaleString()}</p>
            
            <h3 className="comments-title">💬 Comments</h3>
            <div className="comments-section">
              {getCommentsForGroup(viewDetailsGroup.id).length === 0 ? (
                <p className="no-comments">No comments yet</p>
              ) : (
                getCommentsForGroup(viewDetailsGroup.id).map(comment => (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                      <strong>{comment.userRole === 'student' ? '🎓 Student' : '👨‍🏫 Teacher'} - {comment.userName}</strong>
                      <small>{new Date(comment.timestamp).toLocaleString()}</small>
                    </div>
                    <p>{comment.text}</p>
                  </div>
                ))
              )}
            </div>
            
            <button 
              className="add-comment-btn"
              onClick={() => {
                setSelectedGroup(viewDetailsGroup);
                setShowCommentModal(true);
                setViewDetailsGroup(null);
              }}
            >
              ➕ Add Comment
            </button>
            <button className="close-modal-btn" onClick={() => setViewDetailsGroup(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Add Comment Modal */}
      {showCommentModal && (
        <div className="modal-overlay" onClick={() => setShowCommentModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add Comment</h2>
            <p>Project: <strong>{selectedGroup?.title}</strong></p>
            <textarea
              placeholder="Write your feedback here..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="4"
            />
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowCommentModal(false)}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={handleAddComment}>
                Post Comment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}