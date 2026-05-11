const express = require('express');

const {
  getPhones,
  getPhoneById,
  createPhone,
  updatePhoneById,
  deletePhoneById,
} = require('../controllers/phoneController');

const {
  validateCreatePhone,
  validateUpdatePhone,
} = require('../middlewares/phoneValidation');

const router = express.Router();

router.get('/', getPhones);

router.get('/:phoneId', getPhoneById);

router.post('/', validateCreatePhone, createPhone);

router.patch('/:phoneId', validateUpdatePhone, updatePhoneById);

router.delete('/:phoneId', deletePhoneById);

module.exports = router;
