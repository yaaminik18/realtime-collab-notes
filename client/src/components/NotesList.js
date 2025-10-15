import React, { useState } from 'react';

function NoteItem({ note, onUpdate, onDelete, currentUser, users }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const isOwner = note.ownerId === currentUser.id;
  const canEdit = isOwner;
  const canDelete = isOwner;

  const handleSave = () => {
    onUpdate(note.id, { title, content });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title);
    setContent(note.content);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note.id);
    }
  };

  if (isEditing) {
    return (
      <div className="note editing">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="4"
        />
        <div className="note-actions">
          <button onClick={handleSave} className="btn-save">
            ✓ Save
          </button>
          <button onClick={handleCancel} className="btn-cancel">
            ✕ Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`note ${!isOwner ? 'read-only' : ''}`}>
      <div className="note-header">
        <h4>{note.title}</h4>
        {!isOwner && <span className="owner-badge">🔒 Read Only</span>}
      </div>
      <p>{note.content}</p>
      <div className="note-meta">
        <small>
          Created by: {isOwner ? 'You' : (users.get(note.ownerId)?.name || `User ${note.ownerId}`)} | 
          Last updated: {new Date(note.updatedAt).toLocaleString()}
        </small>
      </div>
      
      {(canEdit || canDelete) && (
        <div className="note-actions">
          {canEdit && (
            <button 
              onClick={() => setIsEditing(true)}
              className="btn-edit"
            >
              ✏️ Edit
            </button>
          )}
          {canDelete && (
            <button 
              onClick={handleDelete}
              className="btn-delete"
            >
              🗑️ Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function NotesList({ notes, onUpdate, onDelete, currentUser, users }) {
  const myNotes = notes.filter(note => note.ownerId === currentUser.id);
  const othersNotes = notes.filter(note => note.ownerId !== currentUser.id);

  return (
    <div>
      <h3>📝 Notes ({notes.length})</h3>
      {notes.length === 0 ? (
        <p style={{textAlign: 'center', color: '#888', padding: '40px'}}>📄 No notes found. Try adjusting your search or create a new note!</p>
      ) : (
        <div>
          {myNotes.length > 0 && (
            <div className="notes-group">
              <h4>📝 My Notes ({myNotes.length})</h4>
              {myNotes.map(note => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  currentUser={currentUser}
                  users={users}
                />
              ))}
            </div>
          )}
          
          {othersNotes.length > 0 && (
            <div className="notes-group">
              <h4>👥 Others' Notes ({othersNotes.length})</h4>
              {othersNotes.map(note => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  currentUser={currentUser}
                  users={users}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotesList;