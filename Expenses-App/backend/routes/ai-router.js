const express = require('express');
const {askByAI} = require('../controllers/ai-controller')

const router = express.Router();

router.post('/', askByAI)

module.exports = router;