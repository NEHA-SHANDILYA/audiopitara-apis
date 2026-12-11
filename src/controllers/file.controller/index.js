const AWS = require("aws-sdk");
const fs = require("fs");
const ffmpeg = require('fluent-ffmpeg');

const fileBusiness = require("../../business.layer/file.business/index.js");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../../../utils/helper/common.responses");
require("dotenv").config();

AWS.config.update({
  accessKeyId: process.env.BUCKET_KEY,
  secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY,
  region: process.env.BUCKET_REGION,
});

const s3 = new AWS.S3();

const s3UploadHandler = async (req, res) => {
  try {
    const fileObj = req.file;
    if (typeof fileObj === "object") {
      const { filename, mimetype, size } = fileObj;
      const fileContent = fs.readFileSync(`uploads/${filename}`);
      const params = {
        Bucket: process.env.S3_BUCKET,
        Key: `${filename?.split(".")[0]}_${Date.now()}.${mimetype?.split("/")[1]
          }`,
        Body: fileContent,
        ContentType: mimetype,
        ContentDisposition: "inline",
      };
      const fileData = await s3.upload(params).promise();
      if (fileData) {
        fs.unlink(`uploads/${filename}`, (err) => {
          if (err) throw err;
          console.log("File deleted!");
        });
        res.status(200).send({
          status: 200,
          message: "image uploaded successfully!",
          url: fileData?.Location,
        });
      } else {
        res.status(400).send({
          status: 400,
          message: "image could not be uploaded!",
          url: "",
        });
      }
    } else {
      res.status(400).send({
        status: 400,
        message: "Please provide valid file object!",
      });
    }
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to upload file");
  }
};

// const mp3UploadHandler = async (req, res) => {
//   try {
//     const { body, isBase64Encoded, filename } = event;
//     if (!body || !isBase64Encoded || !filename) {
//       return { statusCode: 400, body: 'Invalid request: Missing file data or filename' };
//     }

//     const input = body;
//     const output = await new Promise((resolve, reject) => {
//       ffmpeg(input)
//         .toFormat('wav')
//         .on('end', () => resolve(Buffer.from(output)))
//         .on('error', reject)
//         .pipe();
//     });

//     await s3.putObject({
//       Bucket: bucket,
//       Key: key.replace('.mp3', '.wav'),
//       Body: output,
//       ContentType: 'audio/wav'
//     }).promise();

//   } catch (err) {
//     sendErrorResponse(res, 500, "Failed to upload file");
//   }
// }


const sharp = require('sharp');

AWS.config.update({
  accessKeyId: process.env.BUCKET_KEY,
  secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY,
  region: process.env.BUCKET_REGION,
});



const resizeAndUpload = async (fileContent, size, mimetype, filename, bucket) => {
  const { width, height, suffix } = size;
  const resizedBuffer = await sharp(fileContent)
    .resize(width, height) // use dynamic width and height
    .toBuffer();
  const fileExtension = mimetype.split("/")[1];
  const params = {
    Bucket: bucket,
    // Key: `${filename.split(".")[0]}_${suffix}_${Date.now()}.${mimetype.split("/")[1]}`,
    Key: `${filename.split(".")[0]}_dimension_${suffix}.${fileExtension}`,
    Body: resizedBuffer,
    ContentType: mimetype,
    ContentDisposition: "inline",
  };

  const fileData = await s3.upload(params).promise();
  return fileData.Location;
};

const V2s3UploadHandler = async (req, res) => {
  try {
    const fileObj = req.file;
    if (typeof fileObj === "object") {
      const { filename, mimetype } = fileObj;
      const filePath = `uploads/${filename}`;

      // Read the file content
      const fileContent = fs.readFileSync(filePath);

      // const sizes = [
      //   { width: 150, height: 150, suffix: 'thumbnail' },
      //   { width: 300, height: 300, suffix: 'medium' },
      //   { width: 768, height: null, suffix: 'medium_large' },
      //   { width: 1024, height: 1024, suffix: 'large' },
      //   { width: 1536, height: 1536, suffix: '1536x1536' },
      //   { width: 2048, height: 2048, suffix: '2048x2048' },
      //   { width: 300, height: 300, suffix: 'woocommerce_thumbnail' },
      //   { width: 600, height: null, suffix: 'woocommerce_single' },
      //   { width: 100, height: 100, suffix: 'woocommerce_gallery_thumbnail' }
      // ];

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
      const uploadedUrls = await Promise.all(sizes.map(size =>
        resizeAndUpload(fileContent, size, mimetype, filename, process.env.S3_BUCKET)
      ));

      fs.unlink(filePath, (err) => {
        if (err) throw err;
        console.log("File deleted!");
      });

      res.status(200).send({
        status: 200,
        message: "Image uploaded successfully!",
        urls: uploadedUrls,
      });
    } else {
      res.status(400).send({
        status: 400,
        message: "Please provide a valid file object!",
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({
      status: 500,
      message: "Failed to upload file",
    });
  }
};



const uploadFileHandler = async (req, res) => {
  try {
    const { filename, path, mimetype, size } = req.file;
    const file = await fileBusiness.uploadFile(filename, path, mimetype, size);
    sendSuccessResponse(res, file);
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to upload file");
  }
};

const getAllFilesHandler = async (req, res) => {
  try {
    const files = await fileBusiness.getAllFiles();
    sendSuccessResponse(res, files);
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to fetch files");
  }
};

const getFileByIdHandler = async (req, res) => {
  try {
    const file = await fileBusiness.getFileById(req.params.id);
    if (!file) {
      return sendErrorResponse(res, 404, "File not found");
    }
    sendSuccessResponse(res, file);
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to fetch file");
  }
};

const updateFileHandler = async (req, res) => {
  try {
    const file = await fileBusiness.updateFile(req.params.id, req.body);
    if (!file) {
      return sendErrorResponse(res, 404, "File not found");
    }
    sendSuccessResponse(res, file);
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to update file");
  }
};

const deleteFileHandler = async (req, res) => {
  try {
    const file = await fileBusiness.deleteFile(req.params.id);
    if (!file) {
      return sendErrorResponse(res, 404, "File not found");
    }
    sendSuccessResponse(res, file);
  } catch (err) {
    console.error(err);
    sendErrorResponse(res, 500, "Failed to delete file");
  }
};

module.exports = {
  s3UploadHandler,
  uploadFileHandler,
  getAllFilesHandler,
  getFileByIdHandler,
  updateFileHandler,
  deleteFileHandler,
  V2s3UploadHandler
};
