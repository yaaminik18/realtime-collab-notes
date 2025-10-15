const router = require('express').Router();
const jwt = require('jsonwebtoken');

// Predefined users for demo
const users = [
  { id: 1, email: 'user1@test.com', password: 'password', name: 'User1 abc' },
  { id: 2, email: 'user2@test.com', password: 'password', name: 'User2 xyz' },
  { id: 3, email: 'user3@test.com', password: 'password', name: 'user3 pqr' }
];

// Helper function to get user by id
const getUserById = (id) => users.find(u => u.id === id);

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ 
      id: user.id, 
      email: user.email, 
      name: user.name 
    }, 
    'secret', 
    { expiresIn: '24h' }
  );
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});


router.get('/users/:id', (req, res) => {
const user = getUserById(parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({error: 'User not found'});
  }
  res.json({id: user.id, email: user.email, name: user.name});
});

module.exports = router;