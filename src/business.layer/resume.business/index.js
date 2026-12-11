const ResumeDAL = require("../../dal/resume.dal");

const addResume = async (resumeData) => {
  try {
    return await ResumeDAL.addResume(resumeData);
  } catch (error) {
    throw error;
  }
};

const getResumeById = async (resumeId) => {
  try {
    return await ResumeDAL.getResumeById(resumeId);
  } catch (error) {
    throw error;
  }
};

const getAllResumes = async () => {
  try {
    return await ResumeDAL.getAllResumes();
  } catch (error) {
    throw error;
  }
};

const updateResume = async (resumeId, updateData) => {
  try {
    return await ResumeDAL.updateResume(resumeId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteResume = async (resumeId) => {
  try {
    return await ResumeDAL.deleteResume(resumeId);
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
