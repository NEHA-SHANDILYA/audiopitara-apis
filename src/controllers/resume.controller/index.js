const ResumeBusiness = require('../../business.layer/resume.business');
const SaveBusiness = require('../../business.layer/save.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const axios = require('axios');


const sendGlobalResume = async (registrationIds, resumePayload) => {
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
      ...resumePayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Resume Sent Successfully');
    } else {
      throw new Error(`Failed to send Resume`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

const addResume = async (req, res) => {
  try {
    const resumeData = req.body;
    const newResume= await ResumeBusiness.addResume(resumeData);
    successResponse(res, { message: 'Resume added successfully', data: newResume }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while creating the resume', 500);
  }
};

const getResumeById = async (req, res) => {
  try {
    const {resumeId } = req.params;
    const resume = await ResumeBusiness.getResumeById(resumeId);
    successResponse(res, { message: 'Resume fetched successfully', data: resume }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the resume', 500);
  }
};

const getAllResumes = async (req, res) => {
  try {
    const Resumes = await ResumeBusiness.getAllResumes();
    successResponse(res, { message: 'List of Resumes fetched successfully', data: Resumes }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the Resumes', 500);
  }
};

const updateResume = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const updateData = req.body;
     await ResumeBusiness.updateResume(resumeId, updateData);
    successResponse(res, { message: 'Resume updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the resume', 500);
  }
};

const deleteResume = async (req, res) => {
  try {
    const { resumeId } = req.params;
    await ResumeBusiness.deleteResume(resumeId);
    successResponse(res, { message: 'Resume deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Resume', 500);
  }
};

module.exports = {
  addResume,
  getResumeById,
  getAllResumes,
  updateResume,
  deleteResume,
};
