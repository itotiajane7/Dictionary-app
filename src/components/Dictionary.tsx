import React from "react";
import SearchForm from "./SearchForm";
import WordCard from "./WordCard";

const Dictionary: React.FC = () => {
  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      <h1 style={{ textAlign: "center" }}>Dictionary App</h1>
      <SearchForm />
      <WordCard />
    </div>
    );
  };

export default Dictionary;
