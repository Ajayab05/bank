const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/accountsController');

router.get('/', ctrl.getAllAccounts);
router.get('/:id', ctrl.getAccountById);
router.post('/', ctrl.createAccount);
router.put('/:id', ctrl.updateAccount);
router.delete('/:id', ctrl.deleteAccount);

module.exports = router;
