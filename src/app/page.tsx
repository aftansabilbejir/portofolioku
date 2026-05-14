import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import TypeWriter from '@/components/TypeWriter';
import ProfileCard from '@/components/ProfileCard';
import { profile, projects, achievements } from '@/lib/data';

export default function Home() {
  return (
   <main className="bg-slate-950/10 text-white min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
       <section id="hero" className="min-h-screen flex items-center px-8 pt-8 bg-slate-900/10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-2 gap-12 items-center">
          
          {/* KIRI - Text */}
          <div>
            <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 text-blue-300 text-sm">
              Available for work
            </div>
            <h1 className="text-6xl font-bold font-['Syne'] mb-4 leading-tight">
              {profile.name.split(' ')[0]}<br />
              {profile.name.split(' ')[1]}<br />
              {profile.name.split(' ')[2]}
            </h1>
            <TypeWriter roles={profile.roles} />
            <p className="text-slate-400 mb-10 leading-relaxed text-lg max-w-lg">
              {profile.bio}
            </p>
            <div className="flex gap-4">
              <a href="#projects" className="px-7 py-3.5 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-blue-500/30">
                Lihat Proyek
              </a>
              <a href="#contact" className="px-7 py-3.5 border border-white/10 hover:border-white/30 rounded-xl transition-all duration-300 hover:-translate-y-1">
                Hubungi Saya
              </a>
            </div>
          </div>

         {/* KANAN - Foto */}
            <div className="relative h-[450px] w-[320px] rounded-3xl overflow-hidden ml-auto shadow-2xl shadow-blue-500/20 border border-white/10">
            <Image
                src={profile.image}
                alt={profile.name}
                fill
                className="object-cover"
                style={{ objectPosition: '50% 10%' }}
            />
            </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-4 ">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold">Tentang Saya</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-['Syne']">Siapa Saya?</h2>
          </div>
            <div className="grid grid-cols-1 max-w-2xl mx-auto">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 font-['Syne']">Skills & Technologies</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Saya adalah siswa SMK yang berfokus pada Backend Development serta pengembangan sistem dan database modern.
              </p>
              <div className="flex flex-wrap gap-3">
                {profile.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-slate-800 rounded-full text-sm hover:bg-slate-700 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-slate-800/50 rounded-2xl p-4 text-center">
                  <h4 className="text-3xl font-bold text-blue-400">{profile.stats.projects}</h4>
                  <span className="text-slate-400 text-sm">Projects Completed</span>
                </div>
                <div className="bg-slate-800/50 rounded-2xl p-4 text-center">
                  <h4 className="text-3xl font-bold text-blue-400">{profile.stats.experience}</h4>
                  <span className="text-slate-400 text-sm">Years Experience</span>
                </div>
              </div>
            </div>
          </div>

      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-['Syne']">Proyek Unggulan</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}
                className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              >
               <div className="relative h-48 bg-slate-800 overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    style={{ objectPosition: 'center' }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">🖥️</div>
                )}
              </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300">{tech}</span>
                    ))}
                  </div>
                  <div className="flex items-center text-blue-400 text-sm font-semibold group-hover:text-blue-300">
                    Lihat Detail
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold">Prestasi</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-['Syne']">Pencapaian</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <Link key={achievement.id} href={`/achievements/${achievement.id}`}
                className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors">{achievement.title}</h3>
                    <p className="text-blue-400 mb-2 text-sm">{achievement.subtitle}</p>
                    <p className="text-slate-400 text-sm mb-3">{achievement.description}</p>
                    <div className="flex items-center text-blue-400 text-sm font-semibold group-hover:text-blue-300">
                      Lihat Detail
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
<section id="contact" className="py-24 px-4">
  <div className="max-w-4xl mx-auto">
    <div className="text-center mb-16">
      <span className="text-blue-400 font-semibold">Kontak</span>
      <h2 className="text-4xl md:text-5xl font-bold mt-2 font-['Syne']">Hubungi Saya</h2>
    </div>
    <div className="grid sm:grid-cols-2 gap-4">

      {/* Email */}
      <a href={`mailto:${profile.contact.email}`}
        className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:bg-white/10 transition-all group">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <div className="font-semibold">Email</div>
          <div className="text-sm text-slate-400">{profile.contact.email}</div>
        </div>
      </a>

      {/* Instagram */}
      <a href="https://www.instagram.com/aftansabill?igsh=cWYxZmxwczhxZ2I3" target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:bg-white/10 transition-all group">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </div>
        <div>
          <div className="font-semibold">Instagram</div>
          <div className="text-sm text-slate-400">@aftansabill</div>
        </div>
      </a>

      {/* LinkedIn */}
      <a href="https://www.linkedin.com/in/satria-aftansabil-502b4b40a" target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:bg-white/10 transition-all group">
        <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </div>
        <div>
          <div className="font-semibold">LinkedIn</div>
          <div className="text-sm text-slate-400">Satria Aftansabil</div>
        </div>
      </a>

      {/* GitHub */}
      <a href="https://github.com/aftansabilbejir" target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:bg-white/10 transition-all group">
        <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </div>
        <div>
          <div className="font-semibold">GitHub</div>
          <div className="text-sm text-slate-400">@aftansabilbejir</div>
        </div>
      </a>

    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <p>© 2026 {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}