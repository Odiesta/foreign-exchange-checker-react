import React from "react";

export default function DeleteButton() {
  return (
    <button className="delete-btn__btn h-8 w-8 bg-neutral-600 rounded-lg border-2 border-neutral-500 [background-image:var(--icon-delete)] bg-center bg-no-repeat hover:bg-neutral-400 hover:[background-image:var(--icon-delete-filled)] hover:border-neutral-300 active:bg-neutral-600 active:border-neutral-500 active:btn-focus"></button>
  );
}
