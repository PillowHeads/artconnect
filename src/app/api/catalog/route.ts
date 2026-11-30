import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const gaya = searchParams.get('gaya') || '';

  const packages = await prisma.paketKomisi.findMany({
    where: {
      AND: [
        search
          ? {
              OR: [
                { nama_paket: { contains: search, mode: 'insensitive' } },
                { artist: { nama: { contains: search, mode: 'insensitive' } } },
              ],
            }
          : {},
        gaya
          ? { artist: { portofolio: { some: { gaya_visual: { equals: gaya, mode: 'insensitive' } } } } }
          : {},
      ],
    },
    include: {
      artist: {
        select: {
          id_pengguna: true,
          nama: true,
          bio: true,
          max_slot: true,
          portofolio: true,
        },
      },
    },
  });

  return NextResponse.json(packages);
}