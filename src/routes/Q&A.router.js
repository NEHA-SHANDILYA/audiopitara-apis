const express = require('express');
const QAController = require('../controllers/Q&A.controller');
const router = express.Router();
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

// Routes for admin
router.post('/add-question', QAController.createQuestion );

// Insert an answer
router.post('/add-answer/:id', QAController.createAnswer );

// Update a question
router.put('/update-question/:id', QAController.modifyQuestion );

router.delete('/show-question/:show_id', QAController.showQuestion );

// Delete a question
router.delete('/delete-question/:id', QAController.removeQuestion );

// Update an answer
router.put('/update-answer/:questionId/:answerId', QAController.modifyAnswer );

// Delete an answer
router.delete('/delete-answer/:questionId/:answerId', QAController.removeAnswer );

// Get all questions
router.get('/questions', QAController.listAllQuestions );

// Get a question by show ID
router.get('/questions/:showId', QAController.getQuestionByShowId );

// Get a question by ID
router.get('/question/:id', QAController.getQuestionById );

// add poll
router.post('/:episodeId/poll', QAController.addPollToQuestion);

// Update poll
router.put('/:episodeId/poll', QAController.updatePollInQuestion);

// Remove a poll from an episode
router.delete('/:episodeId/poll', QAController.removePollFromQuestion);


module.exports = router;
