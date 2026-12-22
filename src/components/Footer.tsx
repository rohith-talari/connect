import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1d242a] py-10 text-center text-white/70 border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 space-y-4">
        <div className="flex flex-wrap justify-center gap-6 text-xs font-bold tracking-[0.16em] uppercase">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/semesters" className="hover:text-white">
            Semesters
          </Link>
          <Link href="/ai-studio" className="hover:text-white">
            AI Studio
          </Link>
          <Link href="/gpa" className="hover:text-white">
            GradeTrack
          </Link>
          <Link href="/study-plus" className="hover:text-white">
            StudyHub
          </Link>
        </div>
        <p className="text-xs tracking-[0.15em] uppercase text-white/50">
          &copy; 2026 BVRIT Connect · Built on Minecraft-WebsiteTemplate
        </p>
      </div>
    </footer>
  );
}
