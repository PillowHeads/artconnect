import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { nama, email, password, peran } = await req.json();

    if (!nama || !email || !password || !['Artist', 'Client'].includes(peran)) {
      return NextResponse.json({ error: 'Data tidak lengkap atau peran tidak valid' }, { status: 400 });
    }

    const existing = await prisma.pengguna.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'E-mail sudah terdaftar' }, { status: 409 });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const user = await prisma.pengguna.create({
      data: { nama, email, password_hash, peran },
    });

    return NextResponse.json({ message: 'Registrasi berhasil', id: user.id_pengguna }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}