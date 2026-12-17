import "./AnimePortrait.css";
import { animeCastSheet } from "../data/animeCastSheet";

export type AnimeCharacterId = "lin" | "meiling" | "yuqi" | "chen" | "kai";

type Props = {
  characterId: AnimeCharacterId;
  alt: string;
  className?: string;
};

export default function AnimePortrait({ characterId, alt, className = "" }: Props) {
  return (
    <div
      className={`anime-portrait anime-portrait-${characterId} ${className}`}
      role="img"
      aria-label={alt}
      style={{ backgroundImage: `url("${animeCastSheet}")` }}
    />
  );
}
