const { Phone } = require('../models');

async function getPhones(req, res) {
  try {
    const phones = await Phone.findAll({
      order: [['id', 'ASC']],
    });

    res.status(200).json(phones);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get phones',
      error: error.message,
    });
  }
}

async function getPhoneById(req, res) {
  try {
    const { phoneId } = req.params;

    const phone = await Phone.findByPk(phoneId);

    if (!phone) {
      return res.status(404).json({
        message: 'Phone not found',
      });
    }

    res.status(200).json(phone);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get phone',
      error: error.message,
    });
  }
}

async function createPhone(req, res) {
  try {
    const phone = await Phone.create(req.body);

    res.status(201).json(phone);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create phone',
      error: error.message,
    });
  }
}

async function updatePhoneById(req, res) {
  try {
    const { phoneId } = req.params;

    const phone = await Phone.findByPk(phoneId);

    if (!phone) {
      return res.status(404).json({
        message: 'Phone not found',
      });
    }

    await phone.update(req.body);

    res.status(200).json(phone);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update phone',
      error: error.message,
    });
  }
}

async function deletePhoneById(req, res) {
  try {
    const { phoneId } = req.params;

    const phone = await Phone.findByPk(phoneId);

    if (!phone) {
      return res.status(404).json({
        message: 'Phone not found',
      });
    }

    await phone.destroy();

    res.status(200).json({
      message: 'Phone deleted successfully',
      deletedPhone: phone,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete phone',
      error: error.message,
    });
  }
}

module.exports = {
  getPhones,
  getPhoneById,
  createPhone,
  updatePhoneById,
  deletePhoneById,
};
