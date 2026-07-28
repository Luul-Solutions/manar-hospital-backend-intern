import User from "../models/user.model"; // or import { User } from '../models/user.model';
import { IUser } from "../models/user.model";

export class UserRepository {
  static async getAllUsers(): Promise<IUser[]> {
    return User.find();
  }

  static async getUserById(id: string): Promise<IUser | null> {
    return User.findById(id);
  }

  static async createUser(data: Partial<IUser>, session: any): Promise<IUser> {
    const user = new User(data);
    return user.save({ session });
  }

  static async updateUser(
    id: string,
    data: Partial<IUser>,
  ): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteUser(id: string): Promise<IUser | null> {
    return User.findByIdAndDelete(id);
  }
}
