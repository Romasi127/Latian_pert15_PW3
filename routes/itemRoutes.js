const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

function checkRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).send('Akses ditolak');
    }
    next();
  };
}

router.get('/items', itemController.getItems);
router.post('/items', checkRole('manager'), itemController.createItem);
router.post('/items/update/:id', itemController.updateItem);
router.post('/items/delete/:id', checkRole('manager'), itemController.deleteItem);

module.exports = router;
