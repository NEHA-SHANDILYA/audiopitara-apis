const dal = require("../../dal/Q&A.dal");

// Create a new question
const createQuestion = async (questionText, show_id, episode_id) => {
  return await dal.createQuestion(questionText, show_id, episode_id);
};

// Get a question by show ID
const getQuestionByShowId = async (showId) => {
  return await dal.getQuestionByShowId(showId);
};

// Get a question by ID
const getQuestionById = async (id) => {
  return await dal.getQuestionById(id);
};

// Add a poll to a question
const addPollToQuestion = async (episodeId, showId, poll) => {
  // Ensure poll conforms to the new format
  const formattedPoll = {
    show_id: poll.show_id,
    episode_id: poll.episode_id,
    query: poll.query,
    startDate: new Date(poll.startDate),
    endDate: new Date(poll.endDate),
    status: poll.status,
    is_multiple: poll.is_multiple,
    pollChoices: poll.pollChoices.map((choice) => ({
      choice: choice.choice,
      responses: choice.responses.map((response) => ({
        user_id: response.user_id,
        user_image: response.user_image,
        user_name: response.user_name,
      })),
    })),
  };
  return await dal.addPollToQuestion(episodeId, showId, formattedPoll);
};

const updatePollInQuestion = async (episodeId, poll) => {
  // Ensure poll conforms to the new format
  const formattedPoll = {
    show_id: poll.show_id,
    episode_id: poll.episode_id,
    query: poll.query,
    startDate: new Date(poll.startDate),
    endDate: new Date(poll.endDate),
    status: poll.status,
    is_multiple: poll.is_multiple,
    pollChoices: poll.pollChoices.map((choice) => ({
      choice: choice.choice,
      responses: choice.responses.map((response) => ({
        user_id: response.user_id,
        user_image: response.user_image,
        user_name: response.user_name,
      })),
    })),
  };
  return await dal.updatePollInQuestion(episodeId, formattedPoll);
};

// Remove a poll from an episode
const removePollFromQuestion = async (episodeId) => {
  return await dal.removePollFromQuestion(episodeId);
};

// Create an answer
const createAnswer = async (questionId, user_id, answerText, isPublished) => {
  return await dal.createAnswer(questionId, user_id, answerText, isPublished);
};

// Modify a question
const modifyQuestion = async (id, newQuestionText, show_id, episode_id) => {
  return await dal.modifyQuestion(id, newQuestionText, show_id, episode_id);
};

const modifyShowQuestion = async (show_id) => {
  return await dal.modifyShowQuestion(show_id);
};

// Remove a question
const removeQuestion = async (id) => {
  return await dal.removeQuestion(id);
};

// Modify an answer
const modifyAnswer = async (
  questionId,
  answerId,
  newAnswerText,
  isPublished
) => {
  return await dal.modifyAnswer(
    questionId,
    answerId,
    newAnswerText,
    isPublished
  );
};

// Remove an answer
const removeAnswer = async (questionId, answerId) => {
  return await dal.removeAnswer(questionId, answerId);
};

// List all questions
const listAllQuestions = async () => {
  return await dal.listAllQuestions();
};

module.exports = {
  createQuestion,
  getQuestionByShowId,
  getQuestionById,
  addPollToQuestion,
  updatePollInQuestion,
  removePollFromQuestion,
  createAnswer,
  modifyQuestion,
  modifyShowQuestion,
  removeQuestion,
  modifyAnswer,
  removeAnswer,
  listAllQuestions,
};
