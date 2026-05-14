import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);
  if (!project) return notFound();

  return (
    <main className="bg-slate-950 text-white min-h-screen px-8 py-24">
      <div className="max-w-3xl mx-auto">
        <Link href="/#projects" className="text-blue-400 hover:text-blue-300 mb-8 inline-block">Kembali</Link>
        <h1 className="text-4xl font-bold font-['Syne'] mb-4">{project.title}</h1>
        <p className="text-slate-400 mb-6">{project.longDescription}</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map(tech => (
            <span key={tech} className="px-3 py-1 bg-slate-800 rounded-full text-sm">{tech}</span>
          ))}
        </div>
        <h2 className="text-xl font-bold mb-4">Fitur</h2>
        <ul className="list-disc list-inside text-slate-400 space-y-2 mb-8">
          {project.features.map((f, index) => <li key={index}>{f}</li>)}
        </ul>
        <p className="text-slate-400"><span className="text-white font-semibold">Tantangan: </span>{project.challenges}</p>
        <p className="text-slate-400 mt-4"><span className="text-white font-semibold">Hasil: </span>{project.outcomes}</p>
      </div>
    </main>
  );
}