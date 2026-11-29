const mongoose = require('mongoose');

const availableSizeSchema = new mongoose.Schema({
  size: { type: String, required: true },
  sku: { type: String, trim: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  discount: { type: String },
  stockQuantity: { type: Number, default: 50, min: 0 },
  inStock: { type: Boolean, default: true },
  image: { type: String }
}, { _id: false });

const reviewSchema = new mongoose.Schema({
  id: { type: String },
  author: { type: String, required: true },
  location: { type: String },
  rating: { type: Number, default: 5 },
  date: { type: String },
  title: { type: String },
  comment: { type: String }
}, { _id: false });

const productSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: [200, 'Product title cannot exceed 200 characters']
    },
    shortName: {
      type: String,
      trim: true
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true
    },
    brand: {
      type: String,
      default: 'ZENVORO',
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      index: true
    },
    section: {
      type: String,
      default: 'best_sellers',
      index: true
    },
    size: {
      type: String,
      default: '30 Gummies'
    },
    price: {
      type: Number,
      required: [true, 'Product selling price is required'],
      min: [0, 'Price must be positive']
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price must be positive']
    },
    discountPercent: {
      type: Number,
      default: 0
    },
    stockQuantity: {
      type: Number,
      default: 100,
      min: [0, 'Stock cannot be negative']
    },
    inStock: {
      type: Boolean,
      default: true,
      index: true
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5
    },
    reviewCount: {
      type: String,
      default: '100'
    },
    ratingsCount: {
      type: String,
      default: '250'
    },
    image: {
      type: String,
      required: [true, 'Primary image is required']
    },
    backImage: {
      type: String,
      default: ''
    },
    images: [{ type: String }],
    badge: {
      type: String,
      default: ''
    },
    assured: {
      type: Boolean,
      default: true
    },
    companionId: {
      type: String,
      default: ''
    },
    comboDiscount: {
      type: Number,
      default: 0
    },
    comboSavingsPercent: {
      type: Number,
      default: 0
    },
    description: {
      type: String,
      required: [true, 'Product description is required']
    },
    availableSizes: [availableSizeSchema],
    highlights: [{ type: String }],
    specifications: {
      type: Map,
      of: String
    },
    marketplaceLinks: {
      amazon: { type: String, default: '' },
      flipkart: { type: String, default: '' },
      meesho: { type: String, default: '' }
    },
    reviews: [reviewSchema],
    status: {
      type: String,
      enum: ['active', 'archived', 'inactive'],
      default: 'active',
      index: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
