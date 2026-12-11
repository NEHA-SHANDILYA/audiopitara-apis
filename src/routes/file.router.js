const express = require("express");
const multer = require("multer");
const fileController = require("../controllers/file.controller");

const router = express.Router();
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage: storage });

router.post(
  "/s3-upload",
  upload.single("file"),
  fileController.s3UploadHandler
);

router.post(
  "/v2/s3-upload",
  upload.single("file"),
  fileController.V2s3UploadHandler
);

// Upload a file
router.post("/upload", upload.single("file"), fileController.uploadFileHandler);

// Fetch all files
router.get("/files", fileController.getAllFilesHandler);

// Fetch a specific file by ID
router.get("/files/:id", fileController.getFileByIdHandler);

// Update a specific file by ID
router.put("/files/:id", fileController.updateFileHandler);

// Delete a specific file by ID
router.delete("/files/:id", fileController.deleteFileHandler);

module.exports = router;
