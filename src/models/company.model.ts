import mongoose, { Document, Schema } from "mongoose";

export interface ICompany extends Document {
  companyName: string;
  companyEmail: string;
  companyAddress: string;
}

const CompanySchema: Schema = new Schema({
  companyName: { type: String, required: true },
  companyEmail: { type: String, required: true, unique: true },
  companyAddress: { type: String },
});

const Company = mongoose.model<ICompany>("Company", CompanySchema);

export default Company;
 