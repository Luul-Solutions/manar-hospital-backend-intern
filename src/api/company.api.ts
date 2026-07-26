import { Router } from "express";
import { CompanyController } from "../controllers/company.controller";

const companyRouter = Router();

// GET all companies
companyRouter.get("/", CompanyController.getAllCompanies);

// GET a single company by ID
companyRouter.get("/:id", CompanyController.getCompanyById);

// POST a new company (create company)
companyRouter.post("/", CompanyController.createCompany);

// PUT (update) a company by ID
companyRouter.put("/:id", CompanyController.updateCompany);

// DELETE a company by ID
companyRouter.delete("/:id", CompanyController.deleteCompany);

export { companyRouter };
