const Question = require("../models/Q&A");
const User = require("../models/user.model");
const FeaturedStreaming = require("../models/FeaturedStreaming.model");

// Create a new question
const createQuestion = async (questionText, show_id, episode_id) => {
  const findQuestion = await Question.find({ episode_id });
  if (findQuestion?.length === 0) {
    const question = new Question({
      question: questionText,
      show_id: show_id,
      episode_id: episode_id,
    });
    return await question.save();
  } else {
    return await Question.findOneAndUpdate(
      { episode_id },
      { question: questionText }
    );
  }
};

// Get a question by Show ID
const getQuestionByShowId = async (showId) => {
  try {
    const question = await Question.find({ show_id: showId })
      .populate({
        path: "answers.user_id",
        select: "firstName lastName user_image",
        model: User,
      })
      .exec();

    if (!question) {
      throw new Error("Question not found");
    }

    let episode_name = "No Episode";
    let show_name = "No Show";

    const updatedQuestion = await Promise.all(
      question?.map(async (item) => {
        const featuredStreaming = await FeaturedStreaming.findOne({
          "episodes._id": item.episode_id,
        });

        if (featuredStreaming) {
          const episode = featuredStreaming.episodes.id(item.episode_id);

          if (episode) {
            episode_name = episode.episode_name;
          }

          show_name = featuredStreaming.show_name || "No Show";
        }

        const answersWithUserNames = item.answers?.map((answer) => {
          const user = answer.user_id;
          const user_name = user
            ? `${user.firstName} ${user.lastName}`
            : "Anonymous";
          return {
            ...answer.toObject(),
            user_name,
            user_image: user ? user.user_image : null,
          };
        });

        const totalVotes = item?.poll?.pollChoices.reduce(
          (acc, choice) => acc + choice.responses.length,
          0
        );

        return {
          _id: item._id,
          question_text: item.question_text,
          episode_name,
          episode_id: item.episode_id,
          show_name,
          question: item?.question,
          answers: answersWithUserNames,
          poll: {
            ...item?.poll?.toObject(),
            votes: totalVotes,
          },
        };
      })
    );
    return updatedQuestion;
  } catch (error) {
    console.error("Error fetching question by show ID:", error);
    throw error;
  }
};

// Get a question by ID
const getQuestionById = async (id) => {
  try {
    const question = await Question.find({ _id: id })
      .populate({
        path: "answers.user_id",
        select: "firstName lastName user_image",
        model: User,
      })
      .exec();

    if (!question) {
      throw new Error("Question not found");
    }

    let episode_name = "No Episode";
    let show_name = "No Show";

    const updatedQuestion = await Promise.all(
      question?.map(async (item) => {
        const featuredStreaming = await FeaturedStreaming.findOne({
          "episodes._id": item.episode_id,
        });

        if (featuredStreaming) {
          const episode = featuredStreaming.episodes.id(item.episode_id);

          if (episode) {
            episode_name = episode.episode_name;
          }

          show_name = featuredStreaming.show_name || "No Show";
        }

        const answersWithUserNames = item.answers?.map((answer) => {
          const user = answer.user_id;
          const user_name = user
            ? `${user.firstName} ${user.lastName}`
            : "Anonymous";
          return {
            ...answer.toObject(),
            user_name,
            user_image: user ? user.user_image : null,
          };
        });

        const totalVotes = item?.poll?.pollChoices.reduce(
          (acc, choice) => acc + choice.responses.length,
          0
        );

        return {
          _id: item._id,
          question_text: item.question_text,
          episode_id: item.episode_id,
          episode_name,
          show_name,
          question: item?.question,
          answers: answersWithUserNames,
          poll: {
            ...item?.poll?.toObject(),
            votes: totalVotes,
          },
        };
      })
    );
    return updatedQuestion;
  } catch (error) {
    console.error("Error fetching question by show ID:", error);
    throw error;
  }
};

// Create a new poll for a question
const addPollToQuestion = async (episodeId, showId, poll) => {
  const findQuestion = await Question.find({ episode_id: episodeId });
  if (findQuestion?.length > 0) {
    return await Question.findOneAndUpdate(
      { episode_id: episodeId },
      { poll },
      { new: true }
    );
  } else {
    const question = new Question({
      question: "",
      show_id: showId,
      episode_id: episodeId,
      poll,
    });
    return await question.save();
  }
};

const updatePollInQuestion = async (episodeId, poll) => {
  return await Question.findOneAndUpdate(
    { episode_id: episodeId },
    { $set: { poll } },
    { returnDocument: "after" }
  );
};

// Remove a poll from an episode
const removePollFromQuestion = async (episodeId) => {
  return await Question.findOneAndUpdate(
    { episode_id: episodeId },
    { $unset: { poll: "" } },
    { new: true }
  );
};

// Create an answer
const createAnswer = async (questionId, user_id, answerText, isPublished) => {
  return await Question.findByIdAndUpdate(
    questionId,
    { $push: { answers: { user_id, answer: answerText, isPublished } } },
    { new: true }
  );
};

// Modify a question
const modifyQuestion = async (id, newQuestionText, show_id, episode_id) => {
  const payload =
    newQuestionText !== ""
      ? { question: newQuestionText, show_id: show_id, episode_id: episode_id }
      : {
          question: newQuestionText,
          show_id: show_id,
          episode_id: episode_id,
          answers: [],
        };
  return await Question.findByIdAndUpdate(id, payload, { new: true });
};

const modifyShowQuestion = async (show_id) => {
  return await Question.deleteMany({ show_id });
};

// Remove a question
const removeQuestion = async (id) => {
  return await Question.findByIdAndDelete(id);
};

// Modify an answer
const modifyAnswer = async (
  questionId,
  answerId,
  newAnswerText,
  isPublished
) => {
  const response = await Question.findOneAndUpdate(
    { _id: questionId, "answers._id": answerId },
    { "answers.$.answer": newAnswerText, "answers.$.isPublished": isPublished },
    { new: true }
  )
    .populate({
      path: "answers.user_id",
      select: "firstName lastName user_image",
      model: User,
    })
    .exec();

  const answersWithUserNames = response.answers?.map((answer) => {
    const user = answer.user_id;
    const user_name = user ? `${user.firstName} ${user.lastName}` : "Anonymous";
    return {
      ...answer.toObject(),
      user_name,
      user_image: user ? user.user_image : null,
    };
  });
  return answersWithUserNames;
};

// Remove an answer
const removeAnswer = async (questionId, answerId) => {
  return await Question.findByIdAndUpdate(
    questionId,
    { $pull: { answers: { _id: answerId } } },
    { new: true }
  );
};

// List all questions
// const listAllQuestions = async () => {
//     try {
//         const questions = await Question.find()
//             .populate({
//                 path: 'answers.user_id',
//                 select: 'firstName lastName user_image',
//                 model: User
//             })
//             .exec();

//         const questionsWithDetails = await Promise.all(questions.map(async question => {
//             const episode = question.episode_id
//                 ? await FeaturedStreaming.findOne(
//                     { "episodes._id": question.episode_id },
//                     { "episodes.$": 1 }
//                 )
//                 : null;
//             const episode_name = episode ? episode.episodes[0].episode_name : 'No Episode';

//             const answersWithUserNames = question.answers.map(answer => {
//                 const user = answer.user_id;
//                 const user_name = user ? `${user.firstName} ${user.lastName}` : 'Anonymous';
//                 return {
//                     ...answer.toObject(),
//                     user_name
//                 };
//             });

//             // Calculate total votes by summing the number of responses for each poll choice
//             const totalVotes = question.poll.pollChoices.reduce((acc, choice) => acc + choice.responses.length, 0);

//             // Format the question object with all poll data and total votes
//             return {
//                 ...question.toObject(),
//                 episode_name,
//                 answers: answersWithUserNames,
//                 poll: {
//                     ...question.poll.toObject(),  // Include all data from the poll object
//                     votes: totalVotes  // Add total votes
//                 }
//             };
//         }));

//         return questionsWithDetails;
//     } catch (error) {
//         console.error('Error fetching questions:', error);
//         throw error;
//     }
// };

const listAllQuestions = async () => {
  try {
    const questions = await Question.find()
      .populate({
        path: "answers.user_id",
        select: "firstName lastName user_image",
        model: User,
      })
      .exec();

    const questionsWithDetails = await Promise.all(
      questions.map(async (question) => {
        let episode_name = "No Episode";
        let show_name = "No Show";

        if (question.episode_id) {
          const featuredStreaming = await FeaturedStreaming.findOne({
            "episodes._id": question.episode_id,
          });

          if (featuredStreaming) {
            const episode = featuredStreaming.episodes.id(question.episode_id);

            if (episode) {
              episode_name = episode.episode_name;
            }

            show_name = featuredStreaming.show_name || "No Show";
          }
        }

        const answersWithUserNames = question.answers.map((answer) => {
          const user = answer.user_id;
          const user_name = user
            ? `${user.firstName} ${user.lastName}`
            : "Anonymous";
          return {
            ...answer.toObject(),
            user_name,
          };
        });

        const totalVotes = question.poll.pollChoices.reduce(
          (acc, choice) => acc + choice.responses.length,
          0
        );

        return {
          ...question.toObject(),
          episode_name,
          show_name,
          answers: answersWithUserNames,
          poll: {
            ...question.poll.toObject(),
            votes: totalVotes,
          },
        };
      })
    );

    return questionsWithDetails;
  } catch (error) {
    console.error("Error fetching questions:", error);
    throw error;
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
  modifyShowQuestion,
  removeQuestion,
  modifyAnswer,
  removeAnswer,
  listAllQuestions,
};
