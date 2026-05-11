function validateCreatePhone(req, res, next) {
  const {
    model,
    brand,
    manufactureYear,
    ramSize,
    processor,
    screenSize,
    hasNfc,
  } = req.body;

  if (
    !model ||
    !brand ||
    !manufactureYear ||
    !ramSize ||
    !processor ||
    !screenSize
  ) {
    return res.status(400).json({
      message: 'All required fields must be filled',
    });
  }

  if (typeof model !== 'string') {
    return res.status(400).json({
      message: 'Model must be a string',
    });
  }

  if (typeof brand !== 'string') {
    return res.status(400).json({
      message: 'Brand must be a string',
    });
  }

  if (manufactureYear < 2000 || manufactureYear > new Date().getFullYear()) {
    return res.status(400).json({
      message: 'Manufacture year is invalid',
    });
  }

  if (ramSize < 1 || ramSize > 64) {
    return res.status(400).json({
      message: 'RAM size must be from 1 to 64 GB',
    });
  }

  if (screenSize < 3 || screenSize > 8) {
    return res.status(400).json({
      message: 'Screen size must be from 3 to 8 inches',
    });
  }

  if (hasNfc !== undefined && typeof hasNfc !== 'boolean') {
    return res.status(400).json({
      message: 'hasNfc must be boolean',
    });
  }

  next();
}

function validateUpdatePhone(req, res, next) {
  const {
    model,
    brand,
    manufactureYear,
    ramSize,
    processor,
    screenSize,
    hasNfc,
  } = req.body;

  if (model !== undefined && typeof model !== 'string') {
    return res.status(400).json({
      message: 'Model must be a string',
    });
  }

  if (brand !== undefined && typeof brand !== 'string') {
    return res.status(400).json({
      message: 'Brand must be a string',
    });
  }

  if (
    manufactureYear !== undefined &&
    (manufactureYear < 2000 || manufactureYear > new Date().getFullYear())
  ) {
    return res.status(400).json({
      message: 'Manufacture year is invalid',
    });
  }

  if (ramSize !== undefined && (ramSize < 1 || ramSize > 64)) {
    return res.status(400).json({
      message: 'RAM size must be from 1 to 64 GB',
    });
  }

  if (screenSize !== undefined && (screenSize < 3 || screenSize > 8)) {
    return res.status(400).json({
      message: 'Screen size must be from 3 to 8 inches',
    });
  }

  if (processor !== undefined && typeof processor !== 'string') {
    return res.status(400).json({
      message: 'Processor must be a string',
    });
  }

  if (hasNfc !== undefined && typeof hasNfc !== 'boolean') {
    return res.status(400).json({
      message: 'hasNfc must be boolean',
    });
  }

  next();
}

module.exports = {
  validateCreatePhone,
  validateUpdatePhone,
};
