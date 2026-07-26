import Company, { ICompany } from "../models/company.model";

export class CompanyRepository {
  // Get all companies
  static async getAllCompanies(): Promise<ICompany[]> {
    return Company.find();
  }

  // Get a single company by ID
  static async getCompanyById(id: string): Promise<ICompany | null> {
    return Company.findById(id);
  }

  // Create a new company
  static async createCompany(data: Partial<ICompany>): Promise<ICompany> {
    const company = new Company(data);
    return company.save();
  }

  // Update a company by ID
  static async updateCompany(
    id: string,
    data: Partial<ICompany>,
  ): Promise<ICompany | null> {
    return Company.findByIdAndUpdate(id, data, { new: true });
  }

  // Delete a company by ID
  static async deleteCompany(id: string): Promise<ICompany | null> {
    return Company.findByIdAndDelete(id);
  }
}
