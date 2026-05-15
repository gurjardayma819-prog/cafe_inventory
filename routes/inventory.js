const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// CREATE - Add a new item
router.post('/', async (req, res) => {
  try {
    const item = new Item(req.body);
    const saved = await item.save();
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// READ - Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ category: 1, name: 1 });
    const totalItems = items.length;
    const lowStock = items.filter(i => i.status === 'low').length;
    const outOfStock = items.filter(i => i.status === 'out').length;
    res.json({ success: true, data: items, totalItems, lowStock, outOfStock });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// READ - Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// UPDATE - Edit item details
router.put('/:id', async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// UPDATE - Restock (increase quantity)
router.patch('/:id/restock', async (req, res) => {
  try {
    const { amount = 10 } = req.body;
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    item.quantity += Number(amount);
    await item.save();
    res.json({ success: true, data: item, message: `Restocked ${item.name} by ${amount} ${item.unit}` });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// UPDATE - Use item (decrease quantity)
router.patch('/:id/use', async (req, res) => {
  try {
    const { amount = 1 } = req.body;
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    if (item.quantity < amount) return res.status(400).json({ success: false, message: 'Insufficient stock' });
    item.quantity -= Number(amount);
    await item.save();
    res.json({ success: true, data: item, message: `Used ${amount} ${item.unit} of ${item.name}` });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE - Remove an item
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, message: `"${deleted.name}" removed from inventory` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
