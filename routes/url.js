const express = require('express');
const router = express.Router()
const {handleGenerateShortUrl,handleGetUrl,handleGetAnalytics} = require('../controllers/url')

router.post('/',handleGenerateShortUrl)
router.get('/:shortId',handleGetUrl);
router.get('/analytics/:shortId',handleGetAnalytics);

module.exports = router