const express = require("express");
const multer = require("multer");

const fileControllers = require("../controllers/s3file.controller");

const router = express.Router();
const { checkDeviceToken } = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type, only images are allowed!'), false);
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

router.post(
  "/uploadedpic",
  upload.single('image'), // Assuming the form field name is 'image'
  fileControllers.uploadedImage
);


router.get(
  "/bannerSize",fileControllers.bannerSize
);

module.exports = router;
