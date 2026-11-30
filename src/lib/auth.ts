import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'artconnect_secret_2026';

export interface UserPayload {
  id_pengguna: string;
  nama: string;
  email: string;
  peran: 'Artist' | 'Client' | 'Admin';
}

export function signToken(payload: UserPayload) {
  return jwt.sign(payload, SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string): UserPayload | null {
  try {
    return jwt.verify(token, SECRET) as UserPayload;
  } catch {
    return null;
  }
}