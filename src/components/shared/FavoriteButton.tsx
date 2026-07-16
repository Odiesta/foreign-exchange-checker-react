import React from "react";
import star from "../../assets/images/icon-star-filled.svg";

export default function FavoriteButton() {
  return (
    <button className="text-neutral-900 flex items-center justify-center bg-lime-500 px-3 py-2 rounded-lg text-preset-5-medium">
      <img src={star} alt="Star" className="brightness-0 w-4 h-4" />{" "}
      <span className="ml-1">FAVORITED</span>
    </button>
  );
}
