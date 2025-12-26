import React from "react";
import TextArea from "./textArea";
import type { FormData } from "../zod_schema/Schema";

type UserInputDetailsProps = {
  data: Partial<FormData>;
  setData: React.Dispatch<React.SetStateAction<Partial<FormData>>>;
};

const UserInputDetails: React.FC<UserInputDetailsProps> = ({ data, setData }) => {
  return (
    <>
      <div className="mb-5 text-gray-400">
        Note: Please provide additional details about the document which you
        have uploaded so for eg: what exactly you want from the document like
        1.overall brief / 2. few conclusions out of it / 3. The custom solutions
        or ideas based on your input/given additional details
      </div>
      <div>
           <label htmlFor="additional-details" className="flex justify-self-start mb-2 font-medium text-text-primary">
          Additional Details
        </label>
        <TextArea data={data} setData={setData} />
      </div>
    </>
  );
};

export default UserInputDetails;
