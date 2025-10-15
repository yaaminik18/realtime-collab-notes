import React from 'react';

function OnlineUsers({ users }) {
  return (
    <div className="online-users">
      <h3>👥 Online Users ({users.length})</h3>
      {users.length === 0 ? (
        <p style={{color: '#888', textAlign: 'center', padding: '20px'}}>😴 No users online</p>
      ) : (
        users.map(user => (
          <div key={user.id} className="user-item">
            <div className="online-indicator"></div>
            <span>{user.name || user.email}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default OnlineUsers;