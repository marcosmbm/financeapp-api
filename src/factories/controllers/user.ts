import { IdGenerator, PasswordHasher } from "@/adapters";
import { CreateUserController } from "@/controllers";
import {
  PostgresCreateUserRepository,
  PostgresGetUserByEmailRepository,
} from "@/repositories";
import { CreateUserUseCase } from "@/use-cases";

export function makeCreateUserController() {
  const postgresCreateUserRepository = new PostgresCreateUserRepository();
  const postgresGetUserByEmailRepository = new PostgresGetUserByEmailRepository();
  const passwordHasher = new PasswordHasher();
  const idGenerator = new IdGenerator();

  const createUserUseCase = new CreateUserUseCase(
    postgresCreateUserRepository,
    postgresGetUserByEmailRepository,
    passwordHasher,
    idGenerator,
  );

  return new CreateUserController(createUserUseCase);
}
