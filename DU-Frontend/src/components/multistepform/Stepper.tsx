import { motion } from "framer-motion";

type Step = {
  id: number;
  label: string;
};

type StepperProps = {
  steps: Step[];
  currentStep: number;
};

export const Stepper = ({ steps, currentStep }: StepperProps) => {
  return (
    <ol className="flex items-center w-full">
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <li key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex items-center">
              <div
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
                  ${
                    isCompleted
                      ? "bg-blue-600 text-white"
                      : isActive
                      ? "border-2 border-blue-600 text-blue-600"
                      : "border border-gray-300 text-gray-400"
                  }
                `}
              >
                {isCompleted ? "✓" : step.id}
              </div>

              <span
                className={`ml-2 text-sm font-medium text-nowrap ${
                  isActive || isCompleted ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Progress Line */}
            {index !== steps.length - 1 && (
              <div className="flex-1 mx-4 h-1 bg-gray-200 rounded">
                {isCompleted && (
                  <motion.div
                    layout
                    className="h-1 bg-blue-600 rounded"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
};
