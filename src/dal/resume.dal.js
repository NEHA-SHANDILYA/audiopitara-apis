const Resume = require('../models/resume.model');

const addResume = async (resumeData) => {
  try {
    return await Resume.create(resumeData);
    console.log(resumeData);
  } catch (error) {
    throw error;
  }
};

const getResumeById = async (resumeId) => {
  try {
    return await Resume.findById(resumeId);
  } catch (error) {
    throw error;
  }
};

const getAllResumes = async () => {
  try {
    return await Resume.find();
  } catch (error) {
    throw error;
  }
};

const updateResume = async (resumeId, updateData) => {
  try {
    return await Resume.findByIdAndUpdate(resumeId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteResume = async (resumeId) => {
  try {
    return await Resume.findByIdAndDelete(resumeId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addResume,
  getResumeById,
  getAllResumes,
  updateResume,
  deleteResume,
};
