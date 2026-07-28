import { CompanyRepository } from "../repositories/company.repository";
import { ICompany } from "../models/company.model";

export class CompanyService {
  // Get all companies
  static async getAllCompanies(): Promise<ICompany[]> {
    return CompanyRepository.getAllCompanies();
  }

  // Get a single company by ID
  static async getCompanyById(id: string): Promise<ICompany | null> {
    return CompanyRepository.getCompanyById(id);
  }

  // Create a new company

  static async createCompany( data: Partial<ICompany>,session: any, ): Promise<ICompany> {
    return CompanyRepository.createCompany(data, session);
  }

  // Update a company by ID
  static async updateCompany(
    id: string,
    data: Partial<ICompany>,
  ): Promise<ICompany | null> {
    return CompanyRepository.updateCompany(id, data);
  }

  // Delete a company by ID
  static async deleteCompany(id: string): Promise<ICompany | null> {
    return CompanyRepository.deleteCompany(id);
  }
}
