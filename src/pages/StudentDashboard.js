import React, { useState } from 'react';

export default function StudentDashboard({ currentUser, teachers, groups, submitProposal, addComment, getCommentsForGroup, handleLogout }) {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [proposalTitle, setProposalTitle] = useState('');
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [viewDetailsGroup, setViewDetailsGroup] = useState(null);

  const myGroups = groups.filter(g => g.studentId === currentUser.id);

  const handleSubmit = () => {
    if (submitProposal(selectedTeacher.id, proposalTitle)) {
      setShowSubmitModal(false);
      setProposalTitle('');
    }
  };

  const handleAddComment = () => {
    if (addComment(selectedGroup.id, commentText, 'student')) {
      setShowCommentModal(false);
      setCommentText('');
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">🎓 Student Dashboard</h1>
          <p className="welcome-text">Welcome back, {currentUser.name}!</p>
        </div>
        <button className="change-role-btn" onClick={handleLogout}>
          Logout →
        </button>
      </div>

      <h2 className="section-title">📚 Available Teachers</h2>
      <div className="teachers-grid">
        {teachers.map(teacher => {
          const isFull = teacher.acceptedGroups >= teacher.capacity;
          return (
            <div key={teacher.id} className="teacher-card">
              <div className="teacher-header">
                <h3>{teacher.name}</h3>
                <span className="capacity-badge">
                  {teacher.acceptedGroups}/{teacher.capacity} groups
                </span>
              </div>
              <div className="capacity-bar">
                <div 
                  className="capacity-fill" 
                  style={{ width: `${(teacher.acceptedGroups / teacher.capacity) * 100}%` }}
                ></div>
              </div>
              <button
                className={`submit-btn ${isFull ? 'disabled' : ''}`}
                disabled={isFull}
                onClick={() => {
                  setSelectedTeacher(teacher);
                  setShowSubmitModal(true);
                }}
              >
                {isFull ? '❌ No Slots Available' : '📝 Submit Proposal'}
              </button>
            </div>
          );
        })}
      </div>

      <h2 className="section-title">📋 My Proposals</h2>
      {myGroups.length === 0 ? (
        <div className="empty-state">
          <p>No proposals yet. Submit your first proposal above!</p>
        </div>
      ) : (
        <div className="proposals-list">
          {myGroups.map(group => {
            const teacher = teachers.find(t => t.id === group.teacherId);
            const groupComments = getCommentsForGroup(group.id);
            return (
              <div key={group.id} className="proposal-card">
                <div className="proposal-header">
                  <h4>{group.title}</h4>
                  <span className={`status-badge ${group.status}`}>
                    {group.status === 'pending' ? '⏳ Pending' : '✅ Accepted'}
                  </span>
                </div>
                <p className="proposal-teacher">Teacher: {teacher?.name}</p>
                <p className="proposal-date">Submitted: {new Date(group.createdAt).toLocaleDateString()}</p>
                <div className="proposal-footer">
                  <span className="comment-count">💬 {groupComments.length} comments</span>
                  <button 
                    className="view-details-btn"
                    onClick={() => setViewDetailsGroup(group)}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Proposal Modal */}
      {showSubmitModal && (
        <div className="modal-overlay" onClick={() => setShowSubmitModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Submit New Proposal</h2>
            <p>Teacher: <strong>{selectedTeacher?.name}</strong></p>
            <input
              type="text"
              placeholder="Enter your project title"
              value={proposalTitle}
              onChange={(e) => setProposalTitle(e.target.value)}
              autoFocus
            />
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowSubmitModal(false)}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={handleSubmit}>
                Submit Proposal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewDetailsGroup && (
        <div className="modal-overlay" onClick={() => setViewDetailsGroup(null)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <h2>Project Details</h2>
            <h3>{viewDetailsGroup.title}</h3>
            <p>Teacher: {teachers.find(t => t.id === viewDetailsGroup.teacherId)?.name}</p>
            <p>Status: <span className={`status-badge ${viewDetailsGroup.status}`}>{viewDetailsGroup.status}</span></p>
            <p>Submitted: {new Date(viewDetailsGroup.createdAt).toLocaleString()}</p>
            
            <h3 className="comments-title">💬 Comments</h3>
            <div className="comments-section">
              {getCommentsForGroup(viewDetailsGroup.id).length === 0 ? (
                <p className="no-comments">No comments yet. Be the first to comment!</p>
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
              placeholder="Write your comment here..."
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