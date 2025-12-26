
import React from "react";
import type { FormData } from "../zod_schema/Schema";

type TextAreaProps = {
  data: Partial<FormData>;
  setData: React.Dispatch<React.SetStateAction<Partial<FormData>>>;
};

const TextArea: React.FC<TextAreaProps> = ({ data, setData }) => {
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData((prev) => ({ ...prev, description: e.target.value }));
  };
  return (
    <textarea
      id="additional-details"
      onChange={onChange}
      data-testid="additional_details_input"
      value={data.description || ""}
      className="w-full min-h-7.5 bg-bg border border-border rounded-xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
      placeholder="Enter additional details..."
    />
  );
};

export default TextArea;
