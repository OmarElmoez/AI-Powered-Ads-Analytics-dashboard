import type { AxiosResponse } from "axios";
import z from "zod";
import type { ApiError } from "@/lib/axios.ts";

export const zRequest = async <T extends z.ZodTypeAny>(schema: T, request: Promise<AxiosResponse>): Promise<z.infer<T>> => {
  const response = await request;
  return schema.parse(response.data);
}

export const zVoidRequest = async (request: Promise<AxiosResponse>): Promise<void> => {
  await request;
  return;
}

export const isApiError = (error: unknown): error is ApiError => {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const typedError = error as Record<string, unknown>;

  return typeof typedError.message === 'string';
}