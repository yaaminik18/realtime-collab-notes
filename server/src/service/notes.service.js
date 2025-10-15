const Note = require('../models/Note');

exports.list = async () => {
  try{
    return await Note.find().sort({ createdAt: -1 });
  }catch(e){
    throw e;
  }
  
};

exports.create = async (payload) => {
  try{
    const note = new Note(payload);
    return await note.save();
  }catch(e){
    throw e;
  } 
};

exports.update = async (id, changes, user) => {
  const note = await Note.findById(id);
  if (!note) throw new Error('Not found');
  
  if (note.ownerId !== user.id) {
    const error = new Error('Forbidden: You can only edit your own notes');
    error.status = 403;
    throw error;
  }
  
  Object.assign(note, changes);
  return await note.save();
};

exports.delete = async (id, user) => {
  const note = await Note.findById(id);
  if (!note) throw new Error('Not found');
  
  if (note.ownerId !== user.id) {
    const error = new Error('Forbidden: You can only delete your own notes');
    error.status = 403;
    throw error;
  }
  
  await Note.findByIdAndDelete(id);
  return true;
};