export type LearningSituation = {
  readonly id: string;
  readonly label: string;
  readonly tags: readonly string[];
};

export declare const situationTopics: readonly LearningSituation[];
export declare function matchesSituation(word: { tags: string[] }, situationId: string): boolean;
