const business = require("../../business.layer/Q&A.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

// Create a new question
const createQuestion = async (req, res) => {
  if (Array.isArray(req.body)) {
    const data = req.body;
    try {
      const bulkAdd = await Promise.all(
        data?.map(async (item) => {
          const { questionText, show_id, episode_id } = item;
          const question = await business.createQuestion(
            questionText,
            show_id,
            episode_id
          );
          return question;
        })
      );
      successResponse(res, bulkAdd, 201);
    } catch (error) {
      errorResponse(res, `Error creating question: ${error.message}`, 500);
    }
  } else {
    const { questionText, show_id, episode_id } = req.body;
    try {
      const question = await business.createQuestion(
        questionText,
        show_id,
        episode_id
      );
      successResponse(res, question, 201);
    } catch (error) {
      errorResponse(res, `Error creating question: ${error.message}`, 500);
    }
  }
};

//Get question by Show ID
const getQuestionByShowId = async (req, res) => {
  try {
    const { showId } = req.params;
    const question = await business.getQuestionByShowId(showId);
    successResponse(res, question, 200);
  } catch (error) {
    errorResponse(res, `Error retrieving question: ${error.message}`, 500);
  }
};

// Get a question by ID
const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await business.getQuestionById(id);
    successResponse(res, question, 200);
  } catch (error) {
    errorResponse(res, `Error retrieving question: ${error.message}`, 500);
  }
};

// Add a poll to a question
const addPollToQuestion = async (req, res) => {
  const { episodeId } = req.params;
  const {
    show_id,
    query,
    startDate,
    endDate,
    status,
    is_multiple,
    pollChoices,
  } = req.body;

  // Validate and format the payload
  if (
    !show_id ||
    !episodeId ||
    !query ||
    !startDate ||
    !endDate ||
    !status ||
    !pollChoices
  ) {
    return errorResponse(res, "Invalid payload", 400);
  }

  const poll = {
    show_id,
    episode_id: episodeId,
    query,
    startDate,
    endDate,
    status,
    is_multiple,
    pollChoices,
  };

  try {
    const updatedEpisode = await business.addPollToQuestion(
      episodeId,
      show_id,
      poll
    );
    if (!updatedEpisode) {
      return errorResponse(res, "Episode not found", 404);
    }
    successResponse(res, updatedEpisode, 200);
  } catch (error) {
    errorResponse(res, `Error adding poll: ${error.message}`, 500);
  }
};

const updatePollInQuestion = async (req, res) => {
  const { episodeId } = req.params;
  const {
    show_id,
    query,
    startDate,
    endDate,
    status,
    is_multiple,
    pollChoices,
  } = req.body;

  // Validate and format the payload
  if (
    !show_id ||
    !episodeId ||
    !query ||
    !startDate ||
    !endDate ||
    !status ||
    !pollChoices
  ) {
    return errorResponse(res, "Invalid payload", 400);
  }

  const poll = {
    show_id,
    episode_id: episodeId,
    query,
    startDate,
    endDate,
    status,
    is_multiple,
    pollChoices,
  };

  try {
    const updatedEpisode = await business.updatePollInQuestion(episodeId, poll);
    if (!updatedEpisode) {
      return errorResponse(res, "Episode not found", 404);
    }
    successResponse(res, updatedEpisode?.poll, 200);
  } catch (error) {
    errorResponse(res, `Error updating poll: ${error.message}`, 500);
  }
};

// Remove a poll from an episode
const removePollFromQuestion = async (req, res) => {
  const { episodeId } = req.params;
  try {
    const updatedEpisode = await business.removePollFromQuestion(episodeId);
    if (!updatedEpisode) {
      return errorResponse(res, "Episode not found", 404);
    }
    successResponse(res, { message: "Poll deleted successfully" }, 200);
  } catch (error) {
    errorResponse(res, `Error removing poll: ${error.message}`, 500);
  }
};

// Create an answer
const createAnswer = async (req, res) => {
  const { id } = req.params;
  const { user_id, answerText, isPublished } = req.body;
  try {
    const question = await business.createAnswer(
      id,
      user_id,
      answerText,
      isPublished
    );
    successResponse(res, question, 201);
  } catch (error) {
    errorResponse(res, `Error creating answer: ${error.message}`, 500);
  }
};

// Modify a question
const modifyQuestion = async (req, res) => {
  const { id } = req.params;
  const { newQuestionText, show_id, episode_id } = req.body;
  try {
    const updatedQuestion = await business.modifyQuestion(
      id,
      newQuestionText,
      show_id,
      episode_id
    );
    if (!updatedQuestion) {
      return errorResponse(res, "Question not found", 404);
    }
    successResponse(res, updatedQuestion, 200);
  } catch (error) {
    errorResponse(res, `Error updating question: ${error.message}`, 500);
  }
};

const showQuestion = async (req, res) => {
  const { show_id } = req.params;
  try {
    const updatedQuestion = await business.modifyShowQuestion(show_id);
    if (!updatedQuestion) {
      return errorResponse(res, "There are no questions present", 404);
    }
    successResponse(res, updatedQuestion, 200);
  } catch (error) {
    errorResponse(res, `Error deleting questions: ${error.message}`, 500);
  }
};

// Remove a question
const removeQuestion = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await business.removeQuestion(id);
    if (!result) {
      return errorResponse(res, "Question not found", 404);
    }
    successResponse(res, { message: "Question deleted successfully" }, 200);
  } catch (error) {
    errorResponse(res, `Error deleting question: ${error.message}`, 500);
  }
};

// Modify an answer
const modifyAnswer = async (req, res) => {
  const { questionId, answerId } = req.params;
  const { newAnswerText, isPublished } = req.body;
  try {
    const updatedQuestion = await business.modifyAnswer(
      questionId,
      answerId,
      newAnswerText,
      isPublished
    );
    if (!updatedQuestion) {
      return errorResponse(res, "Answer not found", 404);
    }
    successResponse(res, updatedQuestion, 200);
  } catch (error) {
    errorResponse(res, `Error updating answer: ${error.message}`, 500);
  }
};

// Remove an answer
const removeAnswer = async (req, res) => {
  const { questionId, answerId } = req.params;
  try {
    const result = await business.removeAnswer(questionId, answerId);
    if (!result) {
      return errorResponse(res, "Answer not found", 404);
    }
    successResponse(res, { message: "Answer deleted successfully" }, 200);
  } catch (error) {
    errorResponse(res, `Error deleting answer: ${error.message}`, 500);
  }
};
// List all questions
const listAllQuestions = async (req, res) => {
  try {
    const questions = await business.listAllQuestions();
    successResponse(res, questions, 200);
  } catch (error) {
    errorResponse(res, `Error retrieving questions: ${error.message}`, 500);
  }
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
  showQuestion,
  removeQuestion,
  modifyAnswer,
  removeAnswer,
  listAllQuestions,
};
