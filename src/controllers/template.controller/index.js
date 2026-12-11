const TemplateBusiness = require('../../business.layer/template.business');
const SaveBusiness = require('../../business.layer/save.business');
const Email = require('../../middlewares/notification.middleware');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const axios = require('axios');


const sendGlobalTemplate = async (registrationIds, templatePayload) => {
  try {
    const fcmServerKey = 'AAAAPWUdc18:APA91bE_vQatZRFPdB69Ar7EV2M78nxZllsEMQc0lTitrxXZRTUxoU6xpEJ3fPDIGC3qfSuUC897CbqZg4yzD7dXYzc09yleU2pL6T4YQ9pcJX9jrT4JtHiSJa2WjxiiPFphQwNzFUQH';
    const fcmEndpoint = 'https://fcm.googleapis.com/fcm/send';

    const axiosConfig = {
      headers: {
        'Authorization': `Bearer ${fcmServerKey}`,
        'Content-Type': 'application/json'
      }
    };

    const payload = {
      registration_ids: registrationIds,
      ...templatePayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Template Sent Successfully');
    } else {
      throw new Error(`Failed to send Template`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

const addTemplate = async (req, res) => {
  try {
    const templateData = req.body;
    const newTemplate = await TemplateBusiness.addTemplate(templateData);
    // const SaveBusiness = require('../../business.layer/save.business');
    const saveData = {
      "save_title": req.body.template_name,
      "save_image": req.body.template_subject,
      "save_message": req.body.template_body
    };
    const email = req.body.template_email;
    const body = req.body.template_body;
    const subject = req.body.template_subject;

    const newSave = await SaveBusiness.addSave(saveData);
    const Emaildata = await Email.EmailNotification(email, body, subject);
    successResponse(res, { message: 'Template added successfully', data: newTemplate }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while creating the template', 500);
  }
};

const getTemplateById = async (req, res) => {
  try {
    const { templateId } = req.params;
    const template = await TemplateBusiness.getTemplateById(templateId);
    successResponse(res, { message: 'Template fetched successfully', data: template }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the template', 500);
  }
};

const getAllTemplates = async (req, res) => {
  try {
    const Templates = await TemplateBusiness.getAllTemplates();
    successResponse(res, { message: 'List of Templates fetched successfully', data: Templates }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the Templates', 500);
  }
};

const updateTemplate = async (req, res) => {
  try {
    const { templateId } = req.params;
    const updateData = req.body;
    await TemplateBusiness.updateTemplate(templateId, updateData);
    successResponse(res, { message: 'Template updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the template', 500);
  }
};

const deleteTemplate = async (req, res) => {
  try {
    const { templateId } = req.params;
    await TemplateBusiness.deleteTemplate(templateId);
    successResponse(res, { message: 'Template deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Template', 500);
  }
};

module.exports = {
  addTemplate,
  getTemplateById,
  getAllTemplates,
  updateTemplate,
  deleteTemplate,
};
