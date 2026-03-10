const MenuItem = require("../models/MenuItems");

exports.addItem = async (req, res) => {
  try {
    const item = new MenuItem({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      image: req.file ? req.file.filename : "",
    });

    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};


exports.getItems = async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json(error);
  }
};