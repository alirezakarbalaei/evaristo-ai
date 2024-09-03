"use client";

import DefaultButton from "@/components/Buttons/DefaultButton/DefaultButton";
import { TruckGpsSvg } from "@/components/svg";
import Typography from "@/components/Typography";
import React, { useState } from "react";
import MobileStepper from "@mui/material/MobileStepper";
import { Button } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";

const page = () => {
  const router = useRouter();
  const steps = [1, 2];
  const [activeStep, setActiveStep] = useState(1);

  const handleNextSteps = () => {
    if (activeStep < steps.length) {
      setActiveStep((prev) => prev + 1);
    } else {
      router.replace("/authentication");
    }
    console.log("active step:", activeStep);
  };

  const stepAnimation = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <main className="flex flex-col items-center justify-end w-full h-screen">
        {activeStep === 1 ? (
          <motion.div
            key="step1"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={stepAnimation}
            transition={{ duration: 0.5 }}
          >
            <StepOne />
          </motion.div>
        ) : null}
        {activeStep === 2 ? (
          <motion.div
            key="step2"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={stepAnimation}
            transition={{ duration: 0.5 }}
          >
            <StepTwo />
          </motion.div>
        ) : null}

      {/* this section is stepper custom bullets */}
        <section className="relative flex flex-row-reverse justify-center gap-[4px] items-center w-full mb-[24px]">
          {steps.map((step, idx: number) => (
            <span
              key={idx}
              className={cn(
                `transition-all w-[4px] h-[4px] bg-[#8D89B1] border rounded-[56px]`,
                {
                  "h-[12px] bg-[#1B1464] ": activeStep === step,
                }
              )}
            ></span>
          ))}
        </section>
        <DefaultButton background="#1B1464" onClick={handleNextSteps}>ادامه</DefaultButton>
    </main>
  );
};

export default page;
