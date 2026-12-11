const TemplateDAL = require("../../dal/template.dal");

const addTemplate = async (templateData) => {
  try {
    return await TemplateDAL.addTemplate(templateData);
  } catch (error) {
    throw error;
  }
};

const getTemplateById = async (templateId) => {
  try {
    return await TemplateDAL.getTemplateById(templateId);
  } catch (error) {
    throw error;
  }
};

const getAllTemplates = async () => {
  try {
    return await TemplateDAL.getAllTemplates();
  } catch (error) {
    throw error;
  }
};

const updateTemplate = async (templateId, updateData) => {
  try {
    return await TemplateDAL.updateTemplate(templateId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteTemplate = async (templateId) => {
  try {
    return await TemplateDAL.deleteTemplate(templateId);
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
