import React from "react";
import { useWordStore } from "../store/WordStore";
import { useDictionary } from "../hooks/useDictionary";

const WordCard: React.FC = () => {
  const word = useWordStore((s) => s.word);
  const { data, isLoading, isError } = useDictionary(word);

  if (!word) return null;
  if (isLoading) return <p>Loading...</p>;
  if (isError || !data?.[0]) return <p>Word not found.</p>;

  const entry = data[0];

  const playAudio = () => {
    const audioUrl = entry.phonetics?.find((p) => p.audio)?.audio;
    if (audioUrl) new Audio(audioUrl).play();
  };

  playAudio();

  return (
    <div style={{ marginTop: "20px", textAlign: "left", maxWidth: "600px", margin: "20px auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>{entry.word}</h2>
       
      </div>
      {entry.phonetic && <p style={{ color: "gray" }}>{entry.phonetic}</p>}
      {entry.meanings.map((meaning, idx) => (
        <div key={idx} style={{ marginTop: "10px" }}>
          <p style={{ fontWeight: "bold" }}>{meaning.partOfSpeech}</p>
          {meaning.definitions.map((def, i) => (
            <p key={i} style={{ marginLeft: "10px" }}>
              - {def.definition} {def.example && `(Example: ${def.example})`}
            </p>
          ))}
        </div>
      ))}
    </div>
    );
 };

export default WordCard;
