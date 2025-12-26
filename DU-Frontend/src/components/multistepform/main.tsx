import React from "react";
import { Stepper } from "./Stepper";
import { StepContent } from "./stepContentWrapper";
import FileUpload from "../FileUpload";
import UserInputDetails from "../userInputDetails";
import { ValidateStep } from "../../validation/FormValidate";
import Confirmation from "../Confirmation";
import type { FormData } from "../../zod_schema/Schema";
import { useNavigate } from "react-router-dom";
export const MultiStepForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [error, setError] = React.useState<string | null>(null);

  const [formData, setFormData] = React.useState<Partial<FormData>>({
    file: undefined,
    description: "",
  });
  const handleSubmit = () => {
    navigate("/analysis", {
      state: {
        file: formData.file,
        description: formData.description,
      },
    });
  };

  const handleNext = () => {
    const errorMessage = ValidateStep(currentStep, formData);

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setError(null);
    setCurrentStep((s) => s + 1);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Stepper
        steps={[
          { id: 1, label: "Upload A File" },
          { id: 2, label: "User Input Details" },
          { id: 3, label: "Confirmation" },
        ]}
        currentStep={currentStep}
      />

      <StepContent step={currentStep}>
        {currentStep === 1 && (
          <FileUpload data={formData} setData={setFormData} />
        )}

        {currentStep === 2 && (
          <UserInputDetails data={formData} setData={setFormData} />
        )}

        {currentStep === 3 && <Confirmation data={formData as FormData} />}
      </StepContent>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <div className="flex justify-between mt-6">
        <button
          disabled={currentStep === 1}
          onClick={() => setCurrentStep((s) => s - 1)}
          className="px-4 py-2 border rounded-md"
        >
          Back
        </button>

        <button
          onClick={currentStep === 3 ? handleSubmit : handleNext}
          className="px-4 py-2 bg-blue-600 text-white rounded-md cursor-pointer"
        >
          {currentStep === 3 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
};