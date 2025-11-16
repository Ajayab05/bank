const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/transactionsController');

router.get('/account/:accountId', ctrl.getTransactionsForAccount);
router.post('/', ctrl.createTransaction);

module.exports = router;
