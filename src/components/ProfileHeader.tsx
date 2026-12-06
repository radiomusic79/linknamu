import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        // placehold.co는 SVG를 반환하므로 Next 이미지 최적화를 거치지 않음
        unoptimized
        className="h-28 w-28 rounded-full object-cover ring-4 ring-white/70 shadow-[0_8px_24px_-8px_rgba(2,132,199,0.35)] sm:h-32 sm:w-32 dark:ring-white/15"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-50">
        {profile.name}
      </h1>
      <p className="mt-2 text-[15px] text-slate-500 sm:text-base dark:text-slate-400">
        {profile.bio}
      </p>
    </header>
  );
}
