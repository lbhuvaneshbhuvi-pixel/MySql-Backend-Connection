const express = require('express');
const router = express.Router();

const controller = require('../controller/control');
const logger = require('../middleware/middleware');

router.get('/', logger, controller.getStudents);
router.post('/add', logger, controller.addStudent);


module.exports = router;