import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const items = await prisma.portofolio.findMany({
    include: { artist: { select: { nama: true } } },
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const authHeader = req.headers.get('authorization');
  const user = authHeader ? verifyToken(authHeader.replace('Bearer ', '')) : null;
  if (!user || user.peran !== 'Artist') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { judul, gaya_visual, gambar_url } = await req.json();
  const item = await prisma.portofolio.create({
    data: {
      id_artist: user.id_pengguna,
      judul,
      gaya_visual,
      gambar_url: gambar_url || '/images/sample1.png',
    },
  });
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID wajib diisi' }, { status: 400 });
  await prisma.portofolio.delete({ where: { id_portofolio: id } });
  return NextResponse.json({ message: 'Konten dihapus' });
}