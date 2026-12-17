import "./AnimePortrait.css";

export type AnimeCharacterId = "lin" | "meiling" | "yuqi" | "chen" | "kai";

type Props = {
  characterId: AnimeCharacterId;
  alt: string;
  className?: string;
};

const portraitSources: Record<AnimeCharacterId, string> = {
  lin: "/characters/anime/lin.webp",
  meiling: "/characters/anime/meiling.webp",
  yuqi: "/characters/anime/yuqi.webp",
  chen: "/characters/anime/chen.webp",
  kai: "/characters/anime/kai.webp",
};

export default function AnimePortrait({ characterId, alt, className = "" }: Props) {
  return (
    <img
      className={`anime-portrait anime-portrait-${characterId} ${className}`}
      src={portraitSources[characterId]}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
