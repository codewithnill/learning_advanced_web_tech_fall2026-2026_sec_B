import type { AuthSession, SignInValues } from "@/lib/auth-schema";

// TEMPORARY fake sign-in. Real NestJS API comes later.
export async function signIn(values: SignInValues): Promise<AuthSession> {
  await new Promise((r) => setTimeout(r, 800)); // pretend network delay
  if (values.password !== "1234") throw new Error("Wrong password (hint: 1234)");
  return {
    accessToken: "fake",
    refreshToken: "fake",
    tokenType: "Bearer",
    expiresIn: 3600,
    refreshTokenExpiresAt: new Date().toISOString(),
    sessionId: "1",
    user: { id: "1", name: "Test User", roles: [], permissions: [] },
  };
}