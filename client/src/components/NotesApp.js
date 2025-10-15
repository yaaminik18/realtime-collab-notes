import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import NoteForm from './NoteForm';
import NotesList from './NotesList';
import OnlineUsers from './OnlineUsers';
import SearchFilter from './SearchFilter';

function NotesApp({ user, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all'); // all, mine, others
  const [users, setUsers] = useState(new Map()); // Cache for user info

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    const newSocket = io('http://localhost:4000', {
      auth: { token }
    });
    
    setSocket(newSocket);
    
    newSocket.on('note:updated', (updatedNote) => {
      setNotes(prev => prev.map(note => 
        note.id === updatedNote.id ? updatedNote : note
      ));
    });
    
    newSocket.on('note:deleted', (data) => {
      setNotes(prev => prev.filter(note => note.id !== data.id));
    });
    
    newSocket.on('users:online', (users) => {
      setOnlineUsers(users);
    });
    
    fetchNotes();
    
    return () => newSocket.close();
  }, []);

  useEffect(() => {
    let filtered = notes;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(note => 
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by ownership
    if (filterBy === 'mine') {
      filtered = filtered.filter(note => note.ownerId === user.id);
    } else if (filterBy === 'others') {
      filtered = filtered.filter(note => note.ownerId !== user.id);
    }
    
    setFilteredNotes(filtered);
  }, [notes, searchTerm, filterBy, user.id]);

  const fetchNotes = async () => {
    try {
      const response = await axios.get('/notes');
      setNotes(response.data);
      
      // Fetch user info for note owners
      const ownerIds = [...new Set(response.data.map(note => note.ownerId))];
      const userPromises = ownerIds.map(async (id) => {
        if (!users.has(id)) {
          try {
            const userResponse = await axios.get(`/auth/users/${id}`);
            return [id, userResponse.data];
          } catch (err) {
            return [id, { id, name: `User ${id}`, email: `user${id}@test.com` }];
          }
        }
        return null;
      });
      
      const userResults = await Promise.all(userPromises);
      const newUsers = new Map(users);
      userResults.forEach(result => {
        if (result) {
          newUsers.set(result[0], result[1]);
        }
      });
      setUsers(newUsers);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    }
  };

  const createNote = async (noteData) => {
    try {
      const response = await axios.post('/notes', noteData);
      setNotes(prev => [...prev, response.data]);
    } catch (err) {
      console.error('Failed to create note:', err);
    }
  };

  const updateNote = (id, changes) => {
    if (socket) {
      socket.emit('note:update', { id, ...changes });
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`/notes/${id}`);
      setNotes(prev => prev.filter(note => note.id !== id));
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };

  return (
    <div>
      <div className="header">
        <h1>📝 Collaborative Notes</h1>
        <div className="user-info">
          <span>Welcome, {user.name || user.email}</span>
          <button onClick={onLogout} style={{width: 'auto', padding: '10px 20px'}}>
            Logout
          </button>
        </div>
      </div>
      
      <div className="notes-app">
        <div className="notes-section">
          <NoteForm onSubmit={createNote} />
          <SearchFilter 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterBy={filterBy}
            onFilterChange={setFilterBy}
          />
          <NotesList 
            notes={filteredNotes} 
            onUpdate={updateNote} 
            onDelete={deleteNote}
            currentUser={user}
            users={users}
          />
        </div>
        
        <OnlineUsers users={onlineUsers} />
      </div>
    </div>
  );
}

export default NotesApp;