import { DefaultError } from "./default";

export class EmailAlreadyInUseError extends DefaultError {
  constructor(email: string) {
    super(`The email ${email} is already in use`);
    this.name = "EmailAlreadyInUseError";
    this.statusCode = 409;
  }
}
