const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  ownerId: { type: Number, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Note', noteSchema);