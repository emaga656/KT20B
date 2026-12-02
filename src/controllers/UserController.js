import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";

class UserController {
  async register(req, res) {
    try {
      const { firstName, lastName, email, password } = req.body;
      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: "Заполните имя, фамилию, email и пароль" });
      }
      if (password.length < 6) {
        return res.status(400).json({ message: "Пароль должен содержать минимум 6 символов" });
      }
      const normalizedEmail = email.toLowerCase().trim();
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({ message: "Пользователь с такой почтой уже существует" });
      }

      const hash = await passwordService.hashPassword(password);
      const newUser = await User.create({ firstName, lastName, email: normalizedEmail, password: hash });
      const token = tokenService.generateToken(newUser._id);

      return res.status(201).json({
        token,
        user: {
          id: newUser._id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          avatar: newUser.avatar,
          role: newUser.role
        }
      });
    } catch (err) {
      if (err.code === 11000) return res.status(400).json({ message: "Этот email уже зарегистрирован" });
      return res.status(500).json({ message: "Ошибка при регистрации", error: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Email и пароль обязательны для заполнения" });
      }

      const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
      if (!user) return res.status(401).json({ message: "Неверный email или пароль" });

      const isPassword = await passwordService.comparePassword(password, user.password);
      if (!isPassword) return res.status(401).json({ message: "Неверный email или пароль" });

      const token = tokenService.generateToken(user._id);
      return res.status(200).json({
        token,
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          role: user.role
        }
      });
    } catch (err) {
      return res.status(500).json({ message: "Ошибка при авторизации", error: err.message });
    }
  }

  async getMe(req, res) {
    const { _id, firstName, lastName, email, avatar, role } = req.user;
    return res.status(200).json({ id: _id, firstName, lastName, email, avatar, role });
  }

  async updateProfile(req, res) {
    try {
      const { firstName, lastName, email, password, avatar } = req.body;
      const updateData = {};
      if (firstName !== undefined) updateData.firstName = firstName;
      if (lastName !== undefined) updateData.lastName = lastName;
      if (email !== undefined) updateData.email = email.toLowerCase().trim();
      if (avatar !== undefined) updateData.avatar = avatar;
      if (password !== undefined) {
        if (password.length < 6) return res.status(400).json({ message: "Пароль должен содержать минимум 6 символов" });
        updateData.password = await passwordService.hashPassword(password);
      }

      const updatedUser = await User.findByIdAndUpdate(req.user._id, updateData, {
        new: true, runValidators: true
      });
      if (!updatedUser) return res.status(404).json({ message: "Пользователь не найден" });

      return res.status(200).json({
        user: {
          id: updatedUser._id,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          email: updatedUser.email,
          avatar: updatedUser.avatar,
          role: updatedUser.role
        }
      });
    } catch (err) {
      if (err.code === 11000) return res.status(400).json({ message: "Этот email уже используется" });
      return res.status(400).json({ message: "Ошибка при обновлении профиля", error: err.message });
    }
  }
}

export default new UserController();
