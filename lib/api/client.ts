function getBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) {
    throw new Error(
      "NEXT_PUBLIC_API_URL não está definida. Crie o .env.local (veja .env.example).",
    );
  }
  return url.replace(/\/$/, "");
}

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Não aciona o handler global de sessão expirada no 401 (/me, /login). */
  skipUnauthorizedHandler?: boolean;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    /** Mensagens individuais quando a API devolve issues do Zod (400). */
    public issues: string[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let onUnauthorized: (() => void) | null = null;
/** Registra o que fazer quando uma chamada autenticada recebe 401 (ex.: redirecionar ao login). */
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

// A API responde { error: string } ou { error: ZodIssue[] } (register/login).
async function parseError(res: Response): Promise<ApiError> {
  const fallback = `Erro ${res.status}`;
  try {
    const data = await res.json();
    const error = data?.error;

    if (typeof error === "string") return new ApiError(res.status, error);

    if (Array.isArray(error)) {
      const issues = error
        .map((i) => (typeof i?.message === "string" ? i.message : null))
        .filter((m): m is string => m !== null);
      return new ApiError(res.status, issues[0] ?? fallback, issues);
    }
  } catch {
    // corpo ausente ou não-JSON
  }
  return new ApiError(res.status, fallback);
}

export async function apiFetch<T>(
  route: string,
  { body, headers, skipUnauthorizedHandler, ...init }: ApiOptions = {},
): Promise<T> {
  const hasBody = body !== undefined;

  let res: Response;
  try {
    res = await fetch(`${getBaseUrl()}${route}`, {
      method: "GET",
      credentials: "include",
      ...init,
      headers: {
        // Fastify devolve 400 se vier JSON content-type com corpo vazio (ex.: DELETE /logout)
        ...(hasBody && { "Content-Type": "application/json" }),
        ...headers,
      },
      body: hasBody ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, "Não foi possível conectar ao servidor");
  }

  if (!res.ok) {
    if (res.status === 401 && !skipUnauthorizedHandler) onUnauthorized?.();
    throw await parseError(res);
  }

  return res.status === 204 ? (undefined as T) : res.json();
}
