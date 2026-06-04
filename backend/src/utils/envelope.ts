
export type ApiEnvelope<T> = {
    status: "success" | "error";
    data: T | null;
    meta?: Record<string, unknown>;
    error?: Array<{ message: string;  code?: string }>;
};

export const ok = <T>(data: T, meta?: Record<string, unknown>): ApiEnvelope<T> => ({
    status: "success",
    data,
    meta,
});

export const fail = (message: string, code?: string): ApiEnvelope<null> => ({
    status: "error",
    data: null,
    error: [{ message, code }],
});