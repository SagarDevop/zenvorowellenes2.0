const mongoose = require('mongoose');

const stockMovementSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true
    },
    productId: {
      type: String,
      required: true,
      index: true
    },
    productName: {
      type: String,
      required: true
    },
    previousQuantity: {
      type: Number,
      required: true
    },
    changeQuantity: {
      type: Number,
      required: true
    },
    newQuantity: {
      type: Number,
      required: true
    },
    type: {
      type: String,
      enum: ['SALE', 'RESTOCK', 'ADJUSTMENT', 'CANCELLATION'],
      required: true
    },
    reason: {
      type: String,
      required: true,
      trim: true
    },
    referenceOrder: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('StockMovement', stockMovementSchema);
