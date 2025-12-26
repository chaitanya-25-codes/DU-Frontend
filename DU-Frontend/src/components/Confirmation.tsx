import React from "react";
import type { FormData } from "../zod_schema/Schema";

const Confirmation = ({ data }: { data: FormData }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Confirm your submission</h2>

      <div className="border rounded-md p-4 bg-gray-50 space-y-2">
        <p className="text-sm">
          <span className="text-gray-500">File:</span>{" "}
          <strong>{data.file.name}</strong>
        </p>

        <p className="text-sm">
          <span className="text-gray-500">Description:</span>
          <br />
          <span className="block mt-1 text-gray-800">{data.description}</span>
        </p>
      </div>
    </div>
  );
};

export default Confirmation;