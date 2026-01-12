const { Item } = require('../models');

exports.getItems = async (req, res) => {
  const items = await Item.findAll({
    where: { is_active: true }
  });

  res.render('dashboard', {
    items,
    user: req.user
  });
};

exports.createItem = async (req, res) => {
  await Item.create({
    item_name: req.body.item_name,
    category: req.body.category,
    price: req.body.price,
    stock_qty: req.body.stock_qty,
    min_stock: req.body.min_stock,
    storage_location: req.body.storage_location,
    is_active: true,
    created_by: req.user.username
  });

  res.redirect('/items');
};

exports.updateItem = async (req, res) => {
  await Item.update({
    stock_qty: req.body.stock_qty,
    storage_location: req.body.storage_location,
    updated_by: req.user.username
  }, {
    where: { id: req.params.id }
  });

  res.redirect('/items');
};

exports.deleteItem = async (req, res) => {
  await Item.update(
    { is_active: false },
    { where: { id: req.params.id } }
  );

  res.redirect('/items');
};
