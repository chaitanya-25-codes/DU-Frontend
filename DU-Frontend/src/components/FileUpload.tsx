import type React from "react";
import type { FormData } from "../zod_schema/Schema";
const FileUpload = ({
  data,
  setData,
}: {
  data: Partial<FormData>;
  // dispatch is a function that sends the updated state
  setData: React.Dispatch<React.SetStateAction<Partial<FormData>>>;
}) => {
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setData((prev) => ({ ...prev, file }));
  };

  return (
    <div className="w-full">
      <input
        id="file_input"
        type="file"
        onChange={onChange}
        data-testid="file_input"
        className="
          block w-full cursor-pointer
          rounded-md
           border-gray-300
          bg-gray-100
          px-3 py-2
          text-sm text-gray-900
          shadow-sm
          file:mr-4 file:rounded-md file:border-0
          file:bg-blue-600 file:px-4 file:py-2
          file:text-sm file:font-semibold file:text-white
          hover:file:bg-blue-700
          focus:outline-none
          focus:ring-2 focus:ring-blue-500
          focus:border-blue-500
        "
      />
      <p className="mt-2 text-sm text-gray-500">
      {data.file ? `Selected file: ${data.file.name}` : "No file selected"}
      </p>
      <p id="file_input_help" className="mt-1 text-sm text-gray-500">
        PDF or DOCX.
      </p>
    </div>
  );
};

export default FileUpload;
