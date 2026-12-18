export const situationTopics = Object.freeze([
  Object.freeze({ id: "intro", label: "แนะนำตัวและทำความรู้จัก", tags: Object.freeze(["family", "society", "emotion", "school"]) }),
  Object.freeze({ id: "campus", label: "ชีวิตในมหาวิทยาลัย", tags: Object.freeze(["school", "daily", "time", "place", "tech"]) }),
  Object.freeze({ id: "food", label: "กินข้าวและสั่งอาหาร", tags: Object.freeze(["food", "shopping", "number"]) }),
  Object.freeze({ id: "shopping", label: "ซื้อของและจ่ายเงิน", tags: Object.freeze(["shopping", "number", "food"]) }),
  Object.freeze({ id: "travel", label: "เดินทางในเมือง", tags: Object.freeze(["travel", "place", "time", "number"]) }),
  Object.freeze({ id: "health", label: "สุขภาพและอากาศ", tags: Object.freeze(["health", "weather", "daily"]) }),
  Object.freeze({ id: "friends", label: "คุยกับเพื่อน", tags: Object.freeze(["emotion", "family", "society", "grammar"]) }),
  Object.freeze({ id: "everyday", label: "กิจวัตรประจำวัน", tags: Object.freeze(["daily", "time", "food", "school"]) }),
]);

export function matchesSituation(word, situationId) {
  if (situationId === "all") return true;
  const situation = situationTopics.find((item) => item.id === situationId);
  if (!situation || !Array.isArray(word?.tags)) return false;
  return word.tags.some((tag) => situation.tags.includes(tag));
}
