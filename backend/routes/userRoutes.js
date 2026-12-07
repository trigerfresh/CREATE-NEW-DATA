const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const router = express.Router()

const userController = require('../controller/userController')

// Absolute uploads directory
const uploadPath = path.join(__dirname, '..', 'uploads')

// Create folder if it doesn't exist
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath)
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      '-' +
      Math.round(Math.random() * 1e9) +
      '-' +
      file.originalname.replace(/\s+/g, '-')

    cb(null, uniqueName)
  },
})

const upload = multer({ storage })

router.post(
  '/',
  upload.fields([
    { name: 'image1', maxCount: 1 },
    { name: 'image2', maxCount: 1 },
  ]),
  userController.create,
)

router.get('/', userController.gUsers)
router.get('/:id', userController.gUsersBYId)

router.put(
  '/:id',
  upload.fields([
    { name: 'image1', maxCount: 1 },
    { name: 'image2', maxCount: 1 },
  ]),
  userController.updateUser,
)

router.delete('/:id', userController.deleteUser)
router.patch('/:id', userController.restoreUser)

module.exports = router
