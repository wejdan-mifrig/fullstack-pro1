import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  deleteUser,
  updateUserInfo,
} from "../model/user.Model.js";

export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();

    if (users.length === 0) {
      return res.status(200).json({
        message: "No Users Yet",
        users: [],
      });
    }

    return res.status(200).json({
      message: "Users fetched successfully",
      users,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getUserByIdController = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ message: "No user chosen" });
    }

    const user = await getUserById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getUserByEmailController = async (req, res) => {
  try {
    const { email } = req.params;

    const user = await getUserByEmail(email);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const userId = req.params.id;

    await deleteUser(userId);

    return res.status(200).json({
      message: "Deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const updateUserInfoController = async (req, res) => {
  try {
    const userId = req.params.id;
    const { email, name } = req.body;

    const existedUser = await getUserById(userId);

    if (!existedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const userInfo = {
      name: name || existedUser.name,
      email: email || existedUser.email,
    };

    const updatedUser = await updateUserInfo(userId, userInfo);

    return res.status(200).json({
      message: "Updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
