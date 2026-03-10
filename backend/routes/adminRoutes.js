// backend/routes/adminRoutes.js
const router = require('express').Router();
const { verifyToken, isAdmin } = require('../middleware/auth');

// any admin-only endpoints go here
router.get('/data', verifyToken, isAdmin, (req, res) => {
  // only the admin user can reach here
  res.json({ secret: 'top‑secret admin info' });
});

module.exports = router;