export declare const SAVE_KEYS: readonly [
  "hsk-learning-game-progress",
  "hsk-learning-game-reviews",
  "love-language-academy-story-v1",
  "love-language-daily-character-talks-v1",
  "love-language-character-routes-v1",
  "love-language-campus-day-v1",
  "love-language-campus-event-hub-v1",
  "love-language-vocabulary-sets-v1"
];

export type SaveKey = (typeof SAVE_KEYS)[number];

export type BackupEnvelope = {
  format: "love-language-academy-save";
  version: 1;
  exportedAt: string;
  saves: Partial<Record<SaveKey, string | null>>;
};

export type BackupStats = {
  learned: number;
  reviews: number;
  studySets: number;
  sections: number;
};

export declare function isValidSaveValue(key: SaveKey, value: unknown): boolean;
export declare function parseBackup(value: unknown): BackupEnvelope;
export declare function getBackupStats(saves: BackupEnvelope["saves"]): BackupStats;
