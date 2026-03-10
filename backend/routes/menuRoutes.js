const router = require("express").Router();

const upload = require("../middleware/upload");
const { verifyToken, isAdmin } = require('../middleware/auth');
const { addItem, getItems } = require("../controllers/menuController");

// admin-only creation route
router.post('/item', verifyToken, isAdmin, upload.single('image'), addItem);

// public listing
router.get('/items', getItems);

module.exports = router;