import { userRepository } from "./user.repository.js";
import { SignupSchema } from "./user.schema.js";
import { v4 as uuid } from "uuid";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export const userService = {
  register: (userData: SignupSchema) => {
    const { name, email, password } = userData;
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);
    return userRepository.createUser({
      name,
      email,
      password: hashedPassword,
      userId: uuid(),
    });
  },
  login: async (email: string, password: string) => {
    const user = await userRepository.findUserByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }
    if (!bcrypt.compareSync(password, user.password)) {
      throw new Error("Invalid password");
    }
    const token = jwt.sign(
      {
        id: user.userId,
      },
      env.JWT_SECRET,
      {
        expiresIn: 60 * 5, //5 minutes
      },
    );
    return { email: user.email, name: user.name, access_token: token };
  },

  getUserById: (id: string) => {
    return userRepository.findUserById(id);
  },
};
