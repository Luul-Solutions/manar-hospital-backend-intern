import { Request, Response } from "express";
import { CompanyService } from "../services/company.service";

export class CompanyController {
  // Get all companies
  static async getAllCompanies(req: Request, res: Response) {
    try {
      const companies = await CompanyService.getAllCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch companies" });
    }
  }

  // Get company by ID
  static async getCompanyById(req: Request, res: Response) {
    const { id } = req.params;
    try {
  const company = await CompanyService.getCompanyById(String(id));
      if (company) {
        res.json(company);
      } else {
        res.status(404).json({ error: "Company not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch company" });
    }
  }

  // Create a new company
  static async createCompany(req: Request, res: Response) {
    try {
      const company = await CompanyService.createCompany(req.body,null);
      res.status(201).json(company);
    } catch (error) {
      res.status(500).json({ error: "Failed to create company" });
    }
  }

  // Update company by ID
  static async updateCompany(req: Request, res: Response) {
    const { id } = req.params;
    try {
   const updatedCompany = await CompanyService.updateCompany(id as string, req.body);
      if (updatedCompany) {
        res.json(updatedCompany);
      } else {
        res.status(404).json({ error: "Company not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to update company" });
    }
  }

  // Delete company by ID
  static async deleteCompany(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const deletedCompany = await CompanyService.deleteCompany(id as string);
      if (deletedCompany) {
        res.status(204).send();
      } else {
        res.status(404).json({ error: "Company not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete company" });
    }
  }
}
