export const API_BASE_URL = "https://api.example.com";
export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
        this.name = "ApiError";
    }
}
export async function fetchjson<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: { "content-type": "application/json" }, ...init,
    })

    if (!response.ok) {
        throw new ApiError(response.statusText, response.status);
    }
    return (await response.json()) as T;
}
