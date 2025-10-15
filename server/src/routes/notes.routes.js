const router = require('express').Router();
const auth = require('../utils/auth.middleware');
const ctrl = require('../controller/notes.controller');


router.get('/', auth, ctrl.listNotes);
router.post('/', auth, ctrl.createNote);
router.put('/:id', auth, ctrl.updateNote);
router.delete('/:id', auth, ctrl.deleteNote);


module.exports = router;