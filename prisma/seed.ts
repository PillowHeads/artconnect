import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('password123', 10);

  // 1. Admin
  await prisma.pengguna.upsert({
    where: { email: 'admin@artconnect.id' },
    update: {},
    create: {
      nama: 'Admin ArtConnect',
      email: 'admin@artconnect.id',
      password_hash: hash,
      peran: 'Admin',
    },
  });

  // 2. Artist
  const artist = await prisma.pengguna.upsert({
    where: { email: 'artist@artconnect.id' },
    update: {},
    create: {
      nama: 'Ayu Lestari (Artist)',
      email: 'artist@artconnect.id',
      password_hash: hash,
      peran: 'Artist',
      bio: 'Ilustrator Anime & VTuber Character Design. Buka komisi setiap minggu!',
      max_slot: 3,
    },
  });

  // 3. Client
  await prisma.pengguna.upsert({
    where: { email: 'client@artconnect.id' },
    update: {},
    create: {
      nama: 'Budi Santoso',
      email: 'client@artconnect.id',
      password_hash: hash,
      peran: 'Client',
    },
  });

  // 4. Portfolio & Commission Packages
  await prisma.portofolio.createMany({
    data: [
      {
        id_artist: artist.id_pengguna,
        judul: 'VTuber Model Full Body',
        gaya_visual: 'Anime',
        gambar_url: '/images/sample1.png',
      },
      {
        id_artist: artist.id_pengguna,
        judul: 'Fantasy Novel Cover',
        gaya_visual: 'Semi-Realis',
        gambar_url: '/images/sample2.png',
      },
    ],
  });

  await prisma.paketKomisi.createMany({
    data: [
      {
        id_artist: artist.id_pengguna,
        nama_paket: 'Anime Headshot / Avatar',
        harga: 150000,
        estimasi_hari: 4,
        maks_revisi: 2,
        aturan_komisi: 'Personal use only. No AI training. Pembayaran via Escrow.',
      },
      {
        id_artist: artist.id_pengguna,
        nama_paket: 'Full Body Character Illustration',
        harga: 450000,
        estimasi_hari: 10,
        maks_revisi: 3,
        aturan_komisi: 'Termasuk hak komersial ringan untuk streaming/VTuber.',
      },
    ],
  });

  console.log('Seed selesai!');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());