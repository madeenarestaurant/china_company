const Product = require('../models/product.model');
const { uploadToS3, deleteFromS3 } = require('../config/s3.config');

/**
 * Get all products with full details
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new product with AWS S3 image upload
 */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, category, price, discount, quantity, seasonOffer, isOutOfStock, description } = req.body;

    // Check if image file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a product image file',
      });
    }

    // Upload to S3
    const s3Result = await uploadToS3(req.file);

    // Build the product data object, parsing values sent via multipart form-data
    const productData = {
      name,
      category,
      price: price ? parseFloat(price) : undefined,
      image: s3Result.url,
      imageS3Key: s3Result.key,
      discount: discount ? parseInt(discount, 10) : 0,
      quantity: quantity ? parseInt(quantity, 10) : 0,
      seasonOffer: seasonOffer || '',
      description: description || '',
    };

    // Parse boolean if sent as string from form-data
    if (isOutOfStock !== undefined) {
      productData.isOutOfStock = isOutOfStock === 'true' || isOutOfStock === true;
    }

    const product = await Product.create(productData);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    // If database save fails, clean up the uploaded S3 image
    if (req.file && error.name !== 'Error') {
      // Find key and try to delete it
      const folderName = process.env.AWS_BUCKET_FOLDER || 'china-files';
      const cleanName = req.file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
      const tempKey = `${folderName}/${cleanName}`;
      await deleteFromS3(tempKey);
    }
    next(error);
  }
};

/**
 * Update an existing product
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Find the existing product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const { name, category, price, discount, quantity, seasonOffer, isOutOfStock, description } = req.body;

    // Update fields directly on the product document
    if (name !== undefined) product.name = name;
    if (category !== undefined) product.category = category;
    if (price !== undefined) product.price = parseFloat(price);
    if (discount !== undefined) product.discount = parseInt(discount, 10);
    if (quantity !== undefined) product.quantity = parseInt(quantity, 10);
    if (seasonOffer !== undefined) product.seasonOffer = seasonOffer;
    if (description !== undefined) product.description = description;

    if (isOutOfStock !== undefined) {
      product.isOutOfStock = isOutOfStock === 'true' || isOutOfStock === true;
    }

    // Check if new image file is provided
    if (req.file) {
      // Upload new image to S3
      const s3Result = await uploadToS3(req.file);
      const oldKey = product.imageS3Key;
      
      product.image = s3Result.url;
      product.imageS3Key = s3Result.key;

      // Delete the old image from S3 safely
      if (oldKey) {
        await deleteFromS3(oldKey);
      }
    }

    // Save triggers the pre-save hooks and does validation
    const updatedProduct = await product.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a product
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Delete image from AWS S3
    if (product.imageS3Key) {
      await deleteFromS3(product.imageS3Key);
    }

    // Delete from database
    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
