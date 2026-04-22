import React from "react";

function Search({ onSearch }) {
  return (
    <input
      placeholder="Search by name..."
      onChange={(e) => onSearch(e.target.value)}
      style={{ margin: "10px 0", padding: "5px" }}
    />
  );
}

export default Search;