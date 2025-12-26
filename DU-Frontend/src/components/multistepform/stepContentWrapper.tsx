import { motion, AnimatePresence } from "framer-motion";

type StepContentProps = {
  step: number;
  children: React.ReactNode;
};

export const StepContent = ({ step, children }: StepContentProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="mt-8 p-6 bg-white rounded-lg shadow-sm"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
