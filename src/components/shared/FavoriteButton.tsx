import React from "react";

export default function FavoriteButton() {
  return (
    <button className="favorite-star-btn__btn text-preset-5-medium leading-none text-neutral-50 bg-neutral-600 border-2 border-neutral-500 py-2 px-3 rounded-lg uppercase flex items-center justify-center gap-1 cursor-pointer disabled:btn-disabled-text">
      <span className="favorite-star-btn__btn-img"></span>

      <span className="favorite-star-btn__btn-img favorite-star-btn__btn-img--pinned"></span>
    </button>
  );
}
