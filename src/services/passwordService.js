import bcrypt from "bcrypt";

class PasswordService {
  hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
  }
}

export default new PasswordService();
