import { useQuery } from "@tanstack/react-query";
import { fetchWord } from "../api/dictionaryApi";
import type { DictionaryResponse } from "../types/dictionary";

export const useDictionary = (word: string) => {
  return useQuery<DictionaryResponse[], Error>({
    queryKey: ["dictionary", word],
    queryFn: () => fetchWord(word),
    enabled: !!word,
    retry: false,
  });
};
