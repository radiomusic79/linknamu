import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-center font-semibold text-slate-800 shadow-[0_8px_24px_-12px_rgba(2,132,199,0.25)] backdrop-blur-md transition duration-300 ease-out hover:border-white/80 hover:bg-white/60 hover:shadow-[0_10px_28px_-12px_rgba(2,132,199,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 active:scale-[0.99] dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:border-white/20 dark:hover:bg-white/10"
    >
      {link.title}
    </a>
  );
}
