import type { DictionaryResponse } from "../types/dictionary";

export const fetchWord = async (word: string): Promise<DictionaryResponse[]> => {
  const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.title || "Error fetching word");
  }
  return res.json();
};
