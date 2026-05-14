import { achievements } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default async function AchievementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const achievement = achievements.find(a => a.id === id);
  if (!achievement) return notFound();

  return (
      <main className="text-white min-h-screen px-8 py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/#achievements" className="text-blue-400 hover:text-blue-300 mb-8 inline-block"> Kembali</Link>

        <div className="grid grid-cols-2 gap-12 items-start mt-4">

          {/* KIRI - Foto */}
          <div className="relative w-full h-[500px] rounded-3xl overflow-hidden sticky top-24">
            <Image
              src={achievement.image}
              alt={achievement.title}
              fill
              className="object-cover"
              style={{ objectPosition: '50% 90%' }}
            />
          </div>

          {/* KANAN - Deskripsi */}
          <div>
            <h1 className="text-4xl font-bold font-['Syne'] mb-2">{achievement.title}</h1>
            <p className="text-blue-400 mb-4">{achievement.subtitle}</p>
            <p className="text-slate-400 mb-8">{achievement.description}</p>
            <h2 className="text-xl font-bold mb-4">Detail</h2>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              {achievement.details.map(d => <li key={d}>{d}</li>)}
            </ul>
          </div>

        </div>
      </div>
    </main>
  );
}