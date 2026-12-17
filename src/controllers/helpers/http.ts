import { ZodError } from "zod";
import { DefaultError } from "@/errors";

interface IHttpResponse {
  status: number;
  body: unknown;
}

export function httpResponse<T = unknown>(status: number, body?: T): IHttpResponse {
  return {
    status,
    body,
  };
}

export function createHttpResponse<T = unknown>(body?: T): IHttpResponse {
  return httpResponse(201, body);
}

export function okHttpResponse<T = unknown>(body?: T): IHttpResponse {
  return httpResponse(200, body);
}

export function httpErrorResponse(error: unknown): IHttpResponse {
  if (error instanceof ZodError) {
    return httpResponse(400, {
      message: error.issues[0].message,
    });
  }

  if (error instanceof DefaultError) {
    return httpResponse(error.statusCode, {
      message: error.message,
    });
  }

  return httpResponse(500, {
    message: "Internal Server Error",
  });
}
