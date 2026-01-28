import { Request, Response } from "express";
import { DetailsUserService } from "../../services/user/DetailUserService";

class DetailUserController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id;

    const detailUser = new DetailsUserService();

    const user = await detailUser.execute(user_id);

    res.json(user);
  }
}

export { DetailUserController };
