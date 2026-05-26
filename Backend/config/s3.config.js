const { S3Client, PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const path = require('path');

// Initialize the S3 client using credentials from .env
const s3Client = new S3Client({
  region: process.env.AWS_REGION ,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const bucketName = process.env.AWS_BUCKET_NAME;
const folderName = process.env.AWS_BUCKET_FOLDER;

/**
 * Uploads a file to AWS S3
 * @param {Object} file - Multer file object containing buffer, originalname, mimetype
 * @returns {Promise<Object>} - Promise resolving to { url, key }
 */
const uploadToS3 = async (file) => {
  if (!file) {
    throw new Error('No file provided for upload');
  }

  // Create a unique file name to avoid collisions
  const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  const ext = path.extname(file.originalname);
  const cleanName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = `${cleanName}-${uniqueSuffix}${ext}`;
  
  // Format target S3 key
  const s3Key = `${folderName}/${fileName}`;

  const uploadParams = {
    Bucket: bucketName,
    Key: s3Key,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  try {
    const command = new PutObjectCommand(uploadParams);
    await s3Client.send(command);
    
    // Construct the public URL of the uploaded image
    const region = process.env.AWS_REGION;
    const imageUrl = `https://${bucketName}.s3.${region}.amazonaws.com/${s3Key}`;

    return {
      url: imageUrl,
      key: s3Key,
    };
  } catch (error) {
    console.error('Error uploading file to S3:', error);
    throw new Error(`Failed to upload image to S3: ${error.message}`);
  }
};

/**
 * Deletes a file from AWS S3
 * @param {string} s3Key - S3 object key to be deleted
 * @returns {Promise<boolean>} - Promise resolving to true if successful
 */
const deleteFromS3 = async (s3Key) => {
  if (!s3Key) return false;

  const deleteParams = {
    Bucket: bucketName,
    Key: s3Key,
  };

  try {
    const command = new DeleteObjectCommand(deleteParams);
    await s3Client.send(command);
    return true;
  } catch (error) {
    console.error('Error deleting file from S3:', error);
    // Log error but don't crash, as database operation might still succeed
    return false;
  }
};

module.exports = {
  s3Client,
  uploadToS3,
  deleteFromS3,
};
