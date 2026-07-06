import React from "react";

export default function SearchInput() {
  return (
    <div className="search-input relative inline-block">
      <img
        src="../assets/images/icon/icon-search.svg"
        alt="Search icon"
        className="search-input__icon absolute left-2 top-1/4 translate-x-1/2 pointer-events-none"
      />
      <input
        type="text"
        className="search-input__input text-preset-5 bg-neutral-700 p-3 pl-8 rounded-lg border border-neutral-200 text-neutral-50 w-64 placeholder:text-neutral-200 focus:outline-none focus:border-lime-500"
        placeholder="Search currencies..."
      />
    </div>
  );
}
