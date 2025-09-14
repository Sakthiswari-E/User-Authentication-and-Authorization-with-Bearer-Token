// Returns user info attached by auth middleware
exports.getMe = async (req, res) => {
  try {
    // req.user is set in middleware after token verification
    const user = req.user;
    return res.json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
