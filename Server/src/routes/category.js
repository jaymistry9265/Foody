const express = require('express');
const router = express.Router();

const {
  addcategory,
  getcategory,
  addmenuitems,
  getmenuitems,
  getbestrateditems,
} = require('../controllers/category'); // Adjust path as needed

// Category routes (accessible via /category/)
router.post('/', addcategory);      // POST /category/
router.get('/', getcategory);       // GET /category/

// Menu item routes (accessible via /category/menuitem)
router.post('/menuitem', addmenuitems);         // POST /category/menuitem
router.get('/menuitem', getmenuitems);          // GET /category/menuitem

// Best rated items (accessible via /category/menuitem/bestrated)
router.get('/menuitem/bestrated', getbestrateditems); // GET /category/menuitem/bestrated

module.exports = router;
