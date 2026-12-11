const Joi = require('joi');

const genreSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
});

const validateGenre = (req, res, next) => {
  const { error } = genreSchema.validate(req.body);
  if (error) {
    res.status(400).json({ error: error.details[0].message });
  } else {
    next();
  }
};

module.exports = {
  validateGenre,
};
