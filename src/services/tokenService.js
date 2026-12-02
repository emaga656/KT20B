import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "recipe_blog_secret_change_me";

class TokenService {
  generateToken(id) {
    return jwt.sign({ id: String(id) }, JWT_SECRET, { expiresIn: "7d" });
  }

  extractToken(req) {
    const header = req.headers.authorization;
    if (!header) return null;
    const [type, token] = header.split(" ");
    return type === "Bearer" ? token : null;
  }

  verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
  }
}

export default new TokenService();
