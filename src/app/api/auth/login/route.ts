import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const user = await prisma.pengguna.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return NextResponse.json({ error: 'E-mail atau kata sandi salah' }, { status: 401 });
    }

    const token = signToken({
      id_pengguna: user.id_pengguna,
      nama: user.nama,
      email: user.email,
      peran: user.peran,
    });

    return NextResponse.json({
      token,
      user: { id_pengguna: user.id_pengguna, nama: user.nama, email: user.email, peran: user.peran },
    });
  } catch {
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}