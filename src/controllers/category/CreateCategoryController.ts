import { Request, Response } from "express";
import { CreateCategoryService } from "../../services/category/CreateCategoryService";

class CreateCategoryController {
  async handle(req: Request, res: Response) {
    const { name } = req.body;

    const CreateCategory = new CreateCategoryService();

    const category = await CreateCategory.execute({ name });

    return res.status(201).json(category);
  }
}

export { CreateCategoryController };
