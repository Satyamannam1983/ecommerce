const express = require('express')
const router = express.Router()
const UploadProductController = require('../controller/uploadProduct')
const authToken = require('../middleware/authToken')

router.post("/upload-product", authToken, UploadProductController)

module.exports = router
