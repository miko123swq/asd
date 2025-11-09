const jsonServer = require('json-server');
const path = require('path');
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'src', 'data', 'db.json'));
const middlewares = jsonServer.defaults();

const PORT = 5000;

server.use(middlewares);
server.use(jsonServer.bodyParser);
// Simple auth endpoints for login/register using the json-server in-memory DB.
server.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const db = router.db; // lowdb instance
  const users = db.get('users').value() || [];
  const user = users.find(u => (u.email === email || u.username === email));
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
  const safeUser = { ...user };
  delete safeUser.password;
  return res.json({ accessToken: token, user: safeUser });
});

server.post('/api/register', (req, res) => {
  const { username, email, password, name } = req.body;
  const db = router.db;
  const users = db.get('users');
  const exists = users.find(u => u.email === email || u.username === username).value();
  if (exists) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const id = Date.now();
  const newUser = { id, username, email, password, role: 'user', name };
  users.push(newUser).write();
  const token = Buffer.from(`${id}:${Date.now()}`).toString('base64');
  const safeUser = { ...newUser };
  delete safeUser.password;
  return res.status(201).json({ accessToken: token, user: safeUser });
});

// Authorization middleware for /api/posts: require token for mutating requests and enforce ownership/admin rules.
server.use((req, res, next) => {
  // Only intercept posts endpoints
  if (!req.path.startsWith('/api/posts')) return next();

  // Helper to extract user from token
  const getUserFromToken = () => {
    const auth = req.headers['authorization'] || req.headers['Authorization'];
    if (!auth) return null;
    const parts = String(auth).split(' ');
    const token = parts.length === 2 ? parts[1] : parts[0];
    try {
      const decoded = Buffer.from(token, 'base64').toString('ascii');
      const id = Number(decoded.split(':')[0]);
      if (!id) return null;
      const db = router.db;
      const user = db.get('users').find({ id }).value();
      return user || null;
    } catch (e) {
      return null;
    }
  };

  // Allow GET requests without auth
  if (req.method === 'GET') return next();

  const user = getUserFromToken();
  if (!user) return res.status(401).json({ message: 'Authentication required' });

  // Create: set author fields from authenticated user
  if (req.method === 'POST') {
    // ensure body exists
    req.body = req.body || {};
    req.body.authorId = user.id;
    req.body.authorName = user.name || user.username;
    return next();
  }

  // For PUT/PATCH/DELETE enforce author or admin
  const match = req.path.match(/\/api\/posts\/(\d+)/);
  const postId = match ? Number(match[1]) : null;
  if (!postId) return res.status(400).json({ message: 'Invalid post id' });

  const db = router.db;
  const post = db.get('posts').find({ id: postId }).value();
  if (!post) return res.status(404).json({ message: 'Post not found' });

  if (user.role === 'admin' || post.authorId === user.id) {
    // protect author fields from being changed
    if (req.method === 'PUT' || req.method === 'PATCH') {
      req.body = req.body || {};
      req.body.authorId = post.authorId;
      req.body.authorName = post.authorName;
    }
    return next();
  }

  return res.status(403).json({ message: 'Forbidden: insufficient rights' });
});

server.use('/api', router);

server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
