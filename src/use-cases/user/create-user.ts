import type { IIdGenerator, IPasswordHasher } from "@/adapters";
import { EmailAlreadyInUseError } from "@/errors";
import type {
  IPostgresCreateUserRepository,
  IPostgresGetUserByEmailRepository,
} from "@/repositories";

export interface ICreateUserUseCaseInput {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface ICreateUserUseCaseOutput {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface ICreateUserUseCase {
  execute(data: ICreateUserUseCaseInput): Promise<ICreateUserUseCaseOutput>;
}

export class CreateUserUseCase implements ICreateUserUseCase {
  private readonly postgresUserRepository: IPostgresCreateUserRepository;
  private readonly postgresGetUserByEmailRepository: IPostgresGetUserByEmailRepository;
  private readonly passwordHasher: IPasswordHasher;
  private readonly idGenerator: IIdGenerator;

  constructor(
    postgresUserRepository: IPostgresCreateUserRepository,
    postgresGetUserByEmailRepository: IPostgresGetUserByEmailRepository,
    passwordHasher: IPasswordHasher,
    idGenerator: IIdGenerator,
  ) {
    this.postgresUserRepository = postgresUserRepository;
    this.postgresGetUserByEmailRepository = postgresGetUserByEmailRepository;
    this.passwordHasher = passwordHasher;
    this.idGenerator = idGenerator;
  }

  async execute(data: ICreateUserUseCaseInput): Promise<ICreateUserUseCaseOutput> {
    const userAlreadyExists = await this.postgresGetUserByEmailRepository.execute({
      email: data.email,
    });

    if (userAlreadyExists) {
      throw new EmailAlreadyInUseError(data.email);
    }

    const userId = this.idGenerator.execute();

    const { hashedPassword } = await this.passwordHasher.execute({
      password: data.password,
    });

    const user = await this.postgresUserRepository.execute({
      id: userId,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      password: hashedPassword,
    });

    console.log(user);

    return user;
  }
}
