import { postgresHelper } from "@/db";

export interface IPostgresCreateUserRepositoryInput {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface IPostgresCreateUserRepositoryOutput {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface IPostgresCreateUserRepository {
  execute(
    data: IPostgresCreateUserRepositoryInput,
  ): Promise<IPostgresCreateUserRepositoryOutput>;
}

export class PostgresCreateUserRepository implements IPostgresCreateUserRepository {
  async execute(
    data: IPostgresCreateUserRepositoryInput,
  ): Promise<IPostgresCreateUserRepositoryOutput> {
    const result = await postgresHelper<IPostgresCreateUserRepositoryOutput>(
      `
        insert into public.users
        (id, first_name, last_name, email, "password")
        values($1, $2, $3, $4, $5)
        returning id, first_name, last_name, email;
    `,
      [data.id, data.first_name, data.last_name, data.email, data.password],
    );

    return result[0];
  }
}
