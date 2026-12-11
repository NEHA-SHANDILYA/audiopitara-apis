const adminDAL = require('../../dal/admin.dal');

const login = async (username, password) => {
  const user = await adminDAL.getUserByUsername(username);
  if (!user || user.password !== password) {
    throw new Error('Invalid username or password');
  }
  const token = generateToken(user._id);
  return token;
};

const addCategory = async (category) => {
  await adminDAL.addCategory(category);
};

const getCategories = async () => {
  const categories = await adminDAL.getCategories();
  return categories;
};

const generateToken = (userId) => {
  // Implement token generation logic (you can use a library like jsonwebtoken)
};

module.exports = {
  login,
  addCategory,
  getCategories,
};
