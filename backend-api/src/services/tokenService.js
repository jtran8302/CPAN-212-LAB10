import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const tokenService = {
  generateAccessToken(user) {
    return jwt.sign(
      {
        userId: String(user._id),
        username: user.username,
        roles: user.roles
      },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn }
    );
  }
};