const User = require("../models/user.model");

const findOne = (filter) => {
  return User.findOne(filter);
};

const findUsers = async (start, end) => {
  return await User.find({})
    .sort({ _id: -1 })
    .skip(start)
    .limit(end - start);
};

const getUser = async (term, type) => {
  const filterOption =
    type === "email"
      ? { email: { $regex: term?.toLowerCase() } }
      : term?.includes("-")
      ? { firstName: term?.split("-")[0], lastName: term?.split("-")[1] }
      : { firstName: term };

  return await User.find(filterOption);
};

module.exports = {
  findOne,
  findUsers,
  getUser,
};
