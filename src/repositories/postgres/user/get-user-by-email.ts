import { postgresHelper } from "@/db";

export interface IPostgresGetUserByEmailRepositoryInput {
  email: string;
}

export interface IPostgresGetUserByEmailRepositoryOutput {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface IPostgresGetUserByEmailRepository {
  execute(
    data: IPostgresGetUserByEmailRepositoryInput,
  ): Promise<IPostgresGetUserByEmailRepositoryOutput | null>;
}

export class PostgresGetUserByEmailRepository
  implements IPostgresGetUserByEmailRepository
{
  async execute(
    data: IPostgresGetUserByEmailRepositoryInput,
  ): Promise<IPostgresGetUserByEmailRepositoryOutput | null> {
    const result = await postgresHelper<IPostgresGetUserByEmailRepositoryOutput>(
      `
        select id, first_name, last_name, email, "password"
        from public.users
        where email = $1;
    `,
      [data.email],
    );

    return result[0] ?? null;
  }
}
