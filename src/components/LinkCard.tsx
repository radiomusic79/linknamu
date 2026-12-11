import type { LinkItem } from "@/data/profile";

const baseClass =
  "relative block w-full rounded-2xl border border-white/60 bg-white/40 px-16 py-4 text-center font-semibold text-slate-800 shadow-[0_8px_24px_-12px_rgba(2,132,199,0.25)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-slate-100";

const interactiveClass =
  "transition duration-300 ease-out hover:border-white/80 hover:bg-white/60 hover:shadow-[0_10px_28px_-12px_rgba(2,132,199,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 active:scale-[0.99] dark:hover:border-white/20 dark:hover:bg-white/10";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onVisit: (id: string) => void;
};

export default function LinkCard({ link, count, onVisit }: LinkCardProps) {
  const content = (
    <>
      {link.title}
      <span className="absolute inset-y-0 right-5 flex items-center text-xs font-normal tabular-nums text-slate-500 dark:text-slate-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </>
  );

  if (!link.url) {
    return <div className={baseClass}>{content}</div>;
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onVisit(link.id)}
      // 마우스 가운데 버튼으로 새 탭을 여는 경우도 집계
      onAuxClick={(event) => {
        if (event.button === 1) onVisit(link.id);
      }}
      className={`${baseClass} ${interactiveClass}`}
    >
      {content}
    </a>
  );
}
