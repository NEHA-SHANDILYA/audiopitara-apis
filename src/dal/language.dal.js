const Language = require('../models/language.model');

const addLanguage = async (languageData) => {
  try {
    return await Language.create(languageData);
  } catch (error) {
    throw error;
  }
};

const getLanguageById = async (languageId) => {
  try {
    return await Language.findById(languageId);
  } catch (error) {
    throw error;
  }
};

const getAllLanguages = async () => {
  try {
    return await Language.find();
  } catch (error) {
    throw error;
  }
};

const updateLanguage = async (languageId, updateData) => {
  try {
    return await Language.findByIdAndUpdate(languageId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteLanguage = async (languageId) => {
  try {
    return await Language.findByIdAndDelete(languageId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addLanguage,
  getLanguageById,
  getAllLanguages,
  updateLanguage,
  deleteLanguage,
};
