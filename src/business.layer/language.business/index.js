const LanguageDAL = require('../../dal/language.dal');

const addLanguage = async (languageData) => {
  try {
    return await LanguageDAL.addLanguage(languageData);
  } catch (error) {
    throw error;
  }
};

const getLanguageById = async (languageId) => {
  try {
    return await LanguageDAL.getLanguageById(languageId);
  } catch (error) {
    throw error;
  }
};

const getAllLanguages = async () => {
  try {
    return await LanguageDAL.getAllLanguages();
  } catch (error) {
    throw error;
  }
};

const updateLanguage = async (languageId, updateData) => {
  try {
    return await LanguageDAL.updateLanguage(languageId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteLanguage = async (languageId) => {
  try {
    return await LanguageDAL.deleteLanguage(languageId);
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
