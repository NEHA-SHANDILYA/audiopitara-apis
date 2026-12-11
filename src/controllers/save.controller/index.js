const SaveBusiness = require('../../business.layer/save.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const axios = require('axios');


const sendGlobalSave = async (registrationIds, savePayload) => {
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
      ...savePayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Save Sent Successfully');
    } else {
      throw new Error(`Failed to send Save`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

const addSave = async (req, res) => {
  try {
    const saveData = req.body;
    const newSave= await SaveBusiness.addSave(saveData);

    successResponse(res, { message: 'Save added successfully', data: newSave }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while creating the save', 500);
  }
};

const getSaveById = async (req, res) => {
  try {
    const {saveId } = req.params;
    const save = await SaveBusiness.getSaveById(saveId);
    successResponse(res, { message: 'Save fetched successfully', data: save }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the save', 500);
  }
};

const getAllSaves = async (req, res) => {
  try {
    const Saves = await SaveBusiness.getAllSaves();
    successResponse(res, { message: 'List of Saves fetched successfully', data: Saves }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the Saves', 500);
  }
};

const updateSave = async (req, res) => {
  try {
    const { saveId } = req.params;
    const updateData = req.body;
     await SaveBusiness.updateSave(saveId, updateData);
    successResponse(res, { message: 'Save updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the save', 500);
  }
};

const deleteSave = async (req, res) => {
  try {
    const { saveId } = req.params;
    await SaveBusiness.deleteSave(saveId);
    successResponse(res, { message: 'Save deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Save', 500);
  }
};

module.exports = {
  addSave,
  getSaveById,
  getAllSaves,
  updateSave,
  deleteSave,
};
