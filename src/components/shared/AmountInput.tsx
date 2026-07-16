import React, { useState } from "react";

interface AmountInput {
  type: string;
}

export default function AmountInput({ type }: AmountInput) {
  const [rawValue, setRawValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/,/g, "");
    if (/^\d*\.?\d*$/.test(cleaned)) {
      setRawValue(cleaned);
    }
  };

  const displayValue = rawValue
    ? Number(rawValue).toLocaleString("en-US")
    : rawValue;

  return (
    <div className="amount-input">
      <input
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        className={`text-preset-1-tablet xl:text-preset-1 w-32 p-1 border-0 border-b border-b-neutral-600 ${type === "Receive" ? "text-lime-500" : "text-neutral-50"} placeholder:text-neutral-200 hover:border-b-neutral-200 focus:outline-0 focus:border-[3px] focus:border-lime-500 focus:rounded-2xl `}
        placeholder="1,000"
      />
    </div>
  );
}
