const mongoose = require('mongoose');

const categories = [
  'Toys & Kids Products',
  'Electronics & Gadgets',
  'Hardware',
  'Sanitizer & Personal Care',
  'Home & Kitchen Items',
  'Garments & Textiles',
  'Bags & Accessories',
  'Automobile Accessories',
  'Office & Stationery',
  'Gift & Decorative Items',
  'Miscellaneous'
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: categories,
        message: 'Please select a valid category'
      }
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Product price cannot be negative']
    },
    image: {
      type: String,
      required: [true, 'Product image is required']
    },
    imageS3Key: {
      type: String,
      required: [true, 'S3 image key is required']
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative'],
      max: [100, 'Discount cannot exceed 100%']
    },
    quantity: {
      type: Number,
      default: 0,
      min: [0, 'Quantity cannot be negative']
    },
    seasonOffer: {
      type: String,
      trim: true,
      default: ''
    },
    isOutOfStock: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: ['in stock', 'out of stock'],
      default: 'in stock'
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    discountedPrice: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Pre-save middleware to keep status, isOutOfStock and discountedPrice in sync
productSchema.pre('save', function () {
  if (this.isOutOfStock) {
    this.status = 'out of stock';
  } else {
    this.status = 'in stock';
  }

  // Calculate discountedPrice
  if (this.discount && this.discount > 0) {
    this.discountedPrice = parseFloat((this.price * (1 - this.discount / 100)).toFixed(2));
  } else {
    this.discountedPrice = this.price;
  }
});

// Pre-update middleware for findOneAndUpdate, etc.
productSchema.pre('findOneAndUpdate', function () {
  const update = this.getUpdate();
  if (!update) return;

  // Extract update fields, supporting both direct updates and $set updates
  const data = update.$set || update;

  // If setting isOutOfStock
  if (data.isOutOfStock !== undefined) {
    if (data.isOutOfStock) {
      data.status = 'out of stock';
    } else {
      data.status = 'in stock';
    }
  } else if (data.status !== undefined) {
    if (data.status === 'out of stock') {
      data.isOutOfStock = true;
    } else {
      data.isOutOfStock = false;
    }
  }

  // Calculate discountedPrice on update
  if (data.price !== undefined || data.discount !== undefined) {
    const price = data.price !== undefined ? data.price : undefined;
    const discount = data.discount !== undefined ? data.discount : undefined;
    if (price !== undefined && discount !== undefined && discount > 0) {
      data.discountedPrice = parseFloat((price * (1 - discount / 100)).toFixed(2));
    } else if (price !== undefined) {
      data.discountedPrice = price;
    }
  }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
