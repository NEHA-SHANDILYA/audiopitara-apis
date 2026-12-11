const LanguageBusiness = require('../../business.layer/language.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const Language = require('../../models/language.model');
const addLanguage = async (req, res) => {
  try {
    const languageData = req.body;
    
    const language_name = req.body.language_name;
    const duplicateLanguage = await Language.findOne({ language_name });
    if (duplicateLanguage) {
      return errorResponse(res, 'Language name already exists', 200);
    }
    const newLanguage = await LanguageBusiness.addLanguage(languageData);
    successResponse(res, { message: 'Language added successfully', data: newLanguage }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding the language', 500);
  }
};

const getLanguageById = async (req, res) => {
  try {
    const { languageId } = req.params;
    const language = await LanguageBusiness.getLanguageById(languageId);
    successResponse(res, { message: 'Language fetched successfully', data: language }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the language', 500);
  }
};

const getAllLanguages = async (req, res) => {
  try {
    const languages = await LanguageBusiness.getAllLanguages();
    successResponse(res, { message: 'List of languages fetched successfully', data: languages }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the languages', 500);
  }
};

const updateLanguage = async (req, res) => {
  try {
    const { languageId } = req.params;
    const updateData = req.body;
    const updatedLanguage = await LanguageBusiness.updateLanguage(languageId, updateData);
    successResponse(res, { message: 'Language updated successfully', data: updatedLanguage }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the language', 500);
  }
};

const deleteLanguage = async (req, res) => {
  try {
    const { languageId } = req.params;
    await LanguageBusiness.deleteLanguage(languageId);
    successResponse(res, { message: 'Language deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the language', 500);
  }
};

module.exports = {
  addLanguage,
  getLanguageById,
  getAllLanguages,
  updateLanguage,
  deleteLanguage,
};
