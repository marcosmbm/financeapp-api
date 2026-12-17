import type { Request } from "express";
import { createUserSchema } from "@/schema";
import type { ICreateUserUseCase } from "@/use-cases";
import { createHttpResponse, httpErrorResponse } from "../helpers";

export class CreateUserController {
  private createUserUseCase: ICreateUserUseCase;

  constructor(createUserUseCase: ICreateUserUseCase) {
    this.createUserUseCase = createUserUseCase;
  }

  async execute(req: Request) {
    try {
      const data = req.body;

      const schema = createUserSchema.parse(data);
      const user = await this.createUserUseCase.execute(schema);

      return createHttpResponse(user);
    } catch (error: unknown) {
      return httpErrorResponse(error);
    }
  }
}
