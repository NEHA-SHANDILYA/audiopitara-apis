const Template = require('../models/template.model');

const addTemplate = async (templateData) => {
  try {
    return await Template.create(templateData);
    console.log(templateData);
  } catch (error) {
    throw error;
  }
};

const getTemplateById = async (templateId) => {
  try {
    return await Template.findById(templateId);
  } catch (error) {
    throw error;
  }
};

const getAllTemplates = async () => {
  try {
    return await Template.find();
  } catch (error) {
    throw error;
  }
};

const updateTemplate = async (templateId, updateData) => {
  try {
    return await Template.findByIdAndUpdate(templateId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteTemplate = async (templateId) => {
  try {
    return await Template.findByIdAndDelete(templateId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addTemplate,
  getTemplateById,
  getAllTemplates,
  updateTemplate,
  deleteTemplate,
};
