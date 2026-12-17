import Image from "next/image";
import type { Profile as ProfileData } from "@/lib/data";

export default function Profile({ profile }: { profile: ProfileData }) {
  return (
    <div className="flex flex-col items-center gap-3">
      {profile.avatarUrl ? (
        <Image
          src={profile.avatarUrl}
          alt={`${profile.name}의 프로필 사진`}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full border-2 border-white/80 shadow-lg shadow-amber-900/20 dark:border-white/15 dark:shadow-black/50"
        />
      ) : (
        // 프로필 사진이 없으면 이름의 첫 글자를 원형 아바타로 표시 (와이어프레임의 원)
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/80 bg-white/60 text-2xl font-bold text-zinc-700 shadow-lg shadow-amber-900/20 backdrop-blur dark:border-white/15 dark:bg-white/[0.07] dark:text-zinc-200 dark:shadow-black/50">
          {profile.name.charAt(0)}
        </div>
      )}

      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{profile.name}</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{profile.bio}</p>
    </div>
  );
}