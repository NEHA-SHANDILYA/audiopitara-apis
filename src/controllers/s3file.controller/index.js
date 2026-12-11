const express = require('express');
const AWS = require('aws-sdk');
const sharp = require('sharp');
const path = require('path');
const axios = require('axios');
const imageSize = require('image-size');

const Shows = require("../../models/FeaturedStreaming.model.js");
const app = express();

// AWS configuration
AWS.config.update({
  accessKeyId: process.env.BUCKET_KEY,
  secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY,
  region: process.env.BUCKET_REGION,
});

const s3 = new AWS.S3();

   const sizes = [
        { width: 150, height: 150, suffix: '150x150' },
        { width: 300, height: 300, suffix: '300x300' },
        { width: 768, height: null, suffix: '768' },
        { width: 1024, height: 1024, suffix: '1024x1024' },
        { width: 1536, height: 1536, suffix: '1536x1536' },
        { width: 2048, height: 2048, suffix: '2048x2048' },
        { width: 600, height: null, suffix: '600' },
        { width: 100, height: 100, suffix: '100x100' }
      ];

const validImageMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/tiff',
  'image/bmp'
];

const validImageExtensions = [
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.webp',
  '.tiff',
  '.bmp'
];

const resizeAndUpload = async (fileContent, size, mimetype, filename, bucket) => {
  try {
    const { width, height, suffix } = size;
    const resizedBuffer = await sharp(fileContent)
      .resize(width, height)
      .toBuffer();

    const fileExtension = mimetype.split("/")[1];
    // const newKey = `${path.basename(filename, path.extname(filename))}_${suffix}.${fileExtension}`;
    const newKey = `${filename.split(".")[0]}_dimension_${suffix}.${fileExtension}`;

    
    const params = {
      Bucket: bucket,
      Key: newKey,
      Body: resizedBuffer,
      ContentType: mimetype,
      ContentDisposition: "inline",
    };

    const fileData = await s3.upload(params).promise();
    return fileData.Location;
  } catch (error) {
    console.error(`Error resizing and uploading image: ${error.message}`);
    throw error;
  }
};

const processImages = async (bucket) => {
  try {
    const listParams = {
      Bucket: bucket,
    };

    const listedObjects = await s3.listObjectsV2(listParams).promise();
    const images = listedObjects.Contents;

    for (const image of images) {
      const getObjectParams = {
        Bucket: bucket,
        Key: image.Key,
      };

      const fileData = await s3.getObject(getObjectParams).promise();
      const fileContent = fileData.Body;
      const mimetype = fileData.ContentType;
      const fileExtension = path.extname(image.Key).toLowerCase();

      console.log(`Processing image ${image.Key} with MIME type ${mimetype}`);

      if (!validImageMimeTypes.includes(mimetype) || !validImageExtensions.includes(fileExtension)) {
        console.warn(`Skipping non-image file: ${image.Key}`);
        continue;
      }

      const uploadedUrls = await Promise.all(sizes.map(size =>
        resizeAndUpload(fileContent, size, mimetype, image.Key, bucket)
      ));

      console.log(`Processed image ${image.Key}:`, uploadedUrls);
    }
  } catch (error) {
    console.error(`Error processing images: ${error.message}`);
    throw error;
  }
};

const uploadedImage = async (req, res) => {
  try {
    await processImages(process.env.S3_BUCKET);
    res.status(200).send({
      status: 200,
      message: 'Images processed successfully!'
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({
      status: 500,
      message: 'Failed to process images'
    });
  }
};


// get banner image size

const bannerSize = async (req, res) => {
  try {
    const shows = await Shows.find().exec();
    const showBanners = await Promise.all(
      shows.map(async (show) => {
        const { width, height } = await getImageSize(show.show_banner);
        return {
          banner: show.show_banner,
          width,
          height,
        };
      })
    );
    res.json(showBanners);
  } catch (error) {
    console.error('Error fetching show banners:', error);
    res.status(500).json({ message: 'Failed to fetch show banners' });
  }
};

const getImageSize = async (imageUrl) => {
  try {
    // console.log('Getting image size for URL:', imageUrl);
    const dimensions = imageSize(await getImageData(imageUrl));
    // console.log('Image size:', dimensions);
    return dimensions;
  } catch (error) {
    console.error('Error getting image size:', error);
    return { width: 0, height: 0 };
  }
};


const getImageData = async (imageUrl) => {
  try {
    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer' // Ensure response data is returned as a buffer
    });
    return response.data; // Return the image data buffer
  } catch (error) {
    console.error('Error fetching image data:', error);
    throw error; // Rethrow the error to be handled by the caller
  }
};


// const bannerSize = async (req,res) => {
//   try {
//     const shows = await Shows.find().exec();
//     const showBanners = shows.map((show) => show.show_banner);
//     console.log(showBanners.length)
//     res.json(showBanners);
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to fetch show banners' });
//   }
// }
module.exports = {
  uploadedImage,
  bannerSize
};
