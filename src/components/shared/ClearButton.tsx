import React from "react";

export default function ClearButton() {
  return (
    <button className="clear-btn__btn text-preset-5-medium m-2.5 text-neutral-200 bg-neutral-600 py-2 px-3 rounded-lg border-2 border-neutral-400 uppercase cursor-pointer disabled:btn-disabled-text hover:bg-neutral-500 hover:disabled:bg-neutral-900 focus:active:outline-0 focus:active:outline-offset-0 focus:btn-focus">
      Clear All
    </button>
  );
}
