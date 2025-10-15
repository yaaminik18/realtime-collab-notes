const NotesService = require('../service/notes.service');


exports.listNotes = async (req, res, next) => {
    try { 
        const notes = await NotesService.list(); 
        res.json(notes); 
    } catch (e) {
        next(e); 
    }
};


exports.createNote = async (req, res, next) => {
    try { 
        const note = await NotesService.create({ ...req.body, ownerId: req.user.id }); 
        res.status(201).json(note); 
    } catch (e) { 
        next(e); 
    }
};


exports.updateNote = async (req, res, next) => {
    try { 
        const note = await NotesService.update(req.params.id, req.body, req.user); 
        res.json(note); 
    } catch (e) { 
        next(e); 
    }
};

exports.deleteNote = async (req, res, next) => {
    try { 
        await NotesService.delete(req.params.id, req.user); 
        res.status(204).send(); 
    } catch (e) { 
        next(e); 
    }
};