import mongoose from "mongoose";
import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CompanyService } from "../services/company.service";

export class UserController {
  // Get all users
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = await UserService.getAllUsers();
      return res.json(users);
    } catch (error) {
      return res.status(500).json({
        error: "Failed to fetch users",
      });
    }
  }

  // Get user by ID
  static async getUserById(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      const user = await UserService.getUserById(id);

      if (!user) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      return res.json(user);
    } catch (error) {
      return res.status(500).json({
        error: "Failed to fetch user",
      });
    }
  }

  // Create user
  static async createUser(req: Request, res: Response) {
    try {
      const user = await UserService.createUser(req.body, null);

      return res.status(201).json(user);
    } catch (error: any) {
      return res.status(500).json({
        error: error.message || "Failed to create user",
      });
    }
  }

  // Update user
  static async updateUser(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      const updatedUser = await UserService.updateUser(id, req.body);

      if (!updatedUser) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      return res.json(updatedUser);
    } catch (error: any) {
      return res.status(500).json({
        error: error.message || "Failed to update user",
      });
    }
  }

  // Delete user
  static async deleteUser(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      const deletedUser = await UserService.deleteUser(id);

      if (!deletedUser) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({
        error: error.message || "Failed to delete user",
      });
    }
  }

  // Create user and company in one transaction
  static async createUserAndCompany(req: Request, res: Response) {
    const session = await mongoose.startSession();

    try {
      session.startTransaction();

      const { userData, companyData } = req.body;

      const user = await UserService.createUser(userData, session);
      const company = await CompanyService.createCompany(companyData, session);

      await session.commitTransaction();

      return res.status(201).json({
        message: "User and Company created successfully",
        user,
        company,
      });
    } catch (error: any) {
      await session.abortTransaction();

      return res.status(500).json({
        message: "Failed to create User and Company",
        error: error.message,
      });
    } finally {
      session.endSession();
    }
  }
}
