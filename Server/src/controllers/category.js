const Category = require('../models/Category'); // ✅ Add this line
const MenuItem = require('../models/MenuItem'); // ✅ And this one


const addcategory= async (req, res) => {
  const { name, image } = req.body;
  if (!name) return res.status(400).json({ message: 'Name is required' });

  try {
    const category = new Category({ name, image });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getcategory= async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/* ✅ Menu Item Routes */
const addmenuitems= async (req, res) => {
  const { name, image, category, price, isVeg, rating, description } = req.body;

  if (!name || !image || !category || price == null || isVeg == null || rating == null)
    return res.status(400).json({ message: 'All fields are required' });

  try {
    const categoryExists = await Category.findOne({ name: category });
    if (!categoryExists) return res.status(404).json({ message: 'Category not found' });

    const menuItem = new MenuItem({ name, image, category, price, isVeg, rating, description });
    await menuItem.save();
    res.status(201).json(menuItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getmenuitems= async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getbestrateditems= async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ rating: -1 }).limit(6);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch best-rated items" });
  }
};

module.exports = {
  addcategory,
  getcategory,
  addmenuitems,
  getmenuitems,
  getbestrateditems,
};