// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;

// const AnswerSchema = new Schema({
//     user_id: {
//         type: String,
//         required: true
//     },
//     answer: {
//         type: String,
//         required: true
//     },
//     isPublished: {
//         type: Boolean,
//         default: true
//     },
//     date: {
//         type: Date,
//         default: Date.now
//     }
// });

// const PollChoiceSchema = new Schema({
//     choice: {
//         type: String,
//         required: true
//     },
//     is_clicked: {
//         type: Boolean,
//         default: false
//     }
// });

// const PollSchema = new Schema({
//     query: {
//         type: String,
//         required: true
//     },
//     startDate: {
//         type: Date,
//         required: true
//     },
//     endDate: {
//         type: Date,
//         required: true
//     },
//     status: {
//         type: String,
//         enum: ['active', 'closed'],
//         default: 'active'
//     },
//     pollChoices: [PollChoiceSchema]
// });

// const QuestionSchema = new Schema({
//     question: {
//         type: String,
//         required: true
//     },
//     episode_id: {
//         type: String,
//         required: false
//     },
//     poll: PollSchema,
//     answers: [AnswerSchema]
// }, { timestamps: true });

// module.exports = mongoose.model('Question', QuestionSchema);

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AnswerSchema = new Schema({
  user_id: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const PollChoiceSchema = new Schema({
  choice: {
    type: String,
    required: true,
  },
  responses: [
    {
      user_id: {
        type: String,
        required: true,
      },
      user_image: {
        type: String,
      },
      user_name: {
        type: String,
      },
    },
  ],
});

const PollSchema = new Schema({
  show_id: {
    type: String,
    required: true,
  },
  episode_id: {
    type: String,
    required: true,
  },
  query: {
    type: String,
    required: true,
  },
  is_multiple: {
    type: Boolean,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "closed"],
    default: "active",
  },
  pollChoices: [PollChoiceSchema],
});

const QuestionSchema = new Schema(
  {
    question: {
      type: String,
    },
    show_id: {
      type: String,
      required: false,
    },
    episode_id: {
      type: String,
      required: false,
    },
    poll: PollSchema,
    answers: [AnswerSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", QuestionSchema);
