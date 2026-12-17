import bcrypt from "bcryptjs";

export interface IPasswordHasherInput {
  password: string;
}

export interface IPasswordHasherOutput {
  hashedPassword: string;
}

export interface IPasswordHasher {
  execute(data: IPasswordHasherInput): Promise<IPasswordHasherOutput>;
}

export class PasswordHasher implements IPasswordHasher {
  async execute(data: IPasswordHasherInput): Promise<IPasswordHasherOutput> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return { hashedPassword };
  }
}
