import React, { useState } from "react";
import { useWordStore } from "../store/WordStore";

const SearchForm: React.FC = () => {
  const { setWord } = useWordStore();
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim() === "") return;
    setWord(input.trim());
  };

  return (
    <div style={{ marginTop: "20px", display: "flex", justifyContent: "center" }}>
      <input
        type="text"
        placeholder="Enter a word..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "10px", width: "60%", borderRadius: "4px" }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Search
        </button>
      </div>
     );
   };

export default SearchForm;
