const punctuation = new Set(Array.from("，。！？；：、,.!?;:…（）()“”‘’「」『』"));

export function tokenizeChineseSentence(sentence: string, dictionary: string[]): string[] {
  const characters = Array.from(sentence);
  const words = [...new Set(dictionary.filter((word) => typeof word === "string" && word.length > 0))]
    .sort((a, b) => Array.from(b).length - Array.from(a).length);
  const tokens: string[] = [];
  let index = 0;

  while (index < characters.length) {
    const current = characters[index];
    if (/\\s/.test(current) || punctuation.has(current)) {
      tokens.push(current);
      index += 1;
      continue;
    }

    const match = words.find((word) => {
      const parts = Array.from(word);
      return parts.length > 1 && characters.slice(index, index + parts.length).join("") === word;
    });
    if (match) {
      tokens.push(match);
      index += Array.from(match).length;
    } else {
      tokens.push(current);
      index += 1;
    }
  }
  return tokens;
}

export function shuffleSentenceTokens<T>(tokens: T[], random: () => number = Math.random): T[] {
  const output = [...tokens];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [output[index], output[swap]] = [output[swap], output[index]];
  }
  if (output.length > 1 && output.every((value, index) => value === tokens[index])) {
    output.push(output.shift() as T);
  }
  return output;
}
