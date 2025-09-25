import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name..."
        className="mb-4 px-4 py-2 border rounded-lg w-80 shadow-sm"
        value={search}
        onChange={(e) =>setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
