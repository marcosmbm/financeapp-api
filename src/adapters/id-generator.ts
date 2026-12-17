import { randomUUID } from "node:crypto";

export interface IIdGenerator {
  execute(): string;
}

export class IdGenerator implements IIdGenerator {
  execute(): string {
    return randomUUID();
  }
}
