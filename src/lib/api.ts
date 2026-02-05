import type { Page, TodoRequest, TodoResponse } from "@/types/todo";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

type FetchOptions = RequestInit & { json?: unknown };

const fetchJson = async <T>(path: string, options: FetchOptions = {}): Promise<T> => {
  const { json, headers, ...rest } = options;
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        ...(headers ?? {}),
      },
      body: json ? JSON.stringify(json) : undefined,
    });
  } catch (error) {
    throw new Error(
      `Cannot reach the API at ${API_BASE_URL}. Is the backend running?`
    );
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const data = (await response.json()) as { message?: string };
      if (data?.message) message = data.message;
    } catch {
      // ignore JSON parsing errors
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};

export const getTodos = async (
  page = 0,
  size = 10,
  sort = "createdAt,desc"
): Promise<Page<TodoResponse>> => {
  const query = new URLSearchParams({
    page: String(page),
    size: String(size),
    sort,
  });
  return fetchJson<Page<TodoResponse>>(`/api/todos?${query.toString()}`);
};

export const getTodo = async (id: number): Promise<TodoResponse> => {
  return fetchJson<TodoResponse>(`/api/todos/${id}`);
};

export const createTodo = async (
  payload: TodoRequest
): Promise<TodoResponse> => {
  return fetchJson<TodoResponse>("/api/todos", {
    method: "POST",
    json: payload,
  });
};

export const updateTodo = async (
  id: number,
  payload: TodoRequest
): Promise<TodoResponse> => {
  return fetchJson<TodoResponse>(`/api/todos/${id}`, {
    method: "PUT",
    json: payload,
  });
};

export const deleteTodo = async (id: number): Promise<void> => {
  return fetchJson<void>(`/api/todos/${id}`, { method: "DELETE" });
};
