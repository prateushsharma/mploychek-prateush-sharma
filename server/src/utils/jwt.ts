import jwt, { SignOptions } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-fallback-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '86400'; // 24h in seconds

export interface TokenPayload {
  sub: string;
  userId: string;
  role: string;
}

export function signToken(payload: TokenPayload): string {
  const opts: SignOptions = { expiresIn: Number(JWT_EXPIRES_IN) };
  return jwt.sign(payload, JWT_SECRET, opts);
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

/**
 * Simulate network/processing delay for async demonstration.
 * Accepts delay in milliseconds via query parameter.
 * Clamped to 0–5000ms to prevent abuse.
 */
export function simulateDelay(delayMs: number): Promise<void> {
  const clamped = Math.min(Math.max(0, delayMs), 5000);
  return new Promise((resolve) => setTimeout(resolve, clamped));
}
