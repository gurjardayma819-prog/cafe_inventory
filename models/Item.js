const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true,
    unique: true
  },
  category: {
    type: String,
    enum: ['Beverage', 'Dairy', 'Dry Goods', 'Fresh Produce', 'Sweeteners', 'Equipment', 'Other'],
    default: 'Other'
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative'],
    default: 0
  },
  unit: {
    type: String,
    default: 'kg',
    trim: true
  },
  minStock: {
    type: Number,
    default: 5
  },
  price: {
    type: Number,
    default: 0,
    min: 0
  }
}, { timestamps: true });

// Virtual: stock status
itemSchema.virtual('status').get(function () {
  if (this.quantity === 0) return 'out';
  if (this.quantity <= this.minStock) return 'low';
  return 'ok';
});

itemSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Item', itemSchema);
