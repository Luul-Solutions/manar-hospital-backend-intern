import Company from "../models/company.model";
import { ICompany } from "../models/company.model";

export class CompanyRepository {
  static async getAllCompanies(): Promise<ICompany[]> {
    return Company.find();
  }

  static async getCompanyById(id: string): Promise<ICompany | null> {
    return Company.findById(id);
  }

  // ✅ Line 15 fixed: Partial<ICompany>, Promise<ICompany>
  static async createCompany(
    data: Partial<ICompany>,
    session: any,
  ): Promise<ICompany> {
    const company = new Company(data);
    return company.save({ session });
  }

  static async updateCompany(
    id: string,
    data: Partial<ICompany>,
  ): Promise<ICompany | null> {
    return Company.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteCompany(id: string): Promise<ICompany | null> {
    return Company.findByIdAndDelete(id);
  }
}
