'use client'
import DefaultButton from "@/components/Buttons/DefaultButton/DefaultButton";
import { HomeSvg, LogoSvg, TruckGpsSvg, GuyTrucksSvg } from "@/components/svg";
import { TextField } from "@mui/material";
import React, { useState } from "react";
import Otp from "./components/otp/Otp";
import PhoneNumber from "./components/PhoneNumber/PhoneNumber";

const page = () => {
  const [otpStep, setOtpStep] = useState<boolean>(true);
  
  return (
    <section className="flex flex-col items-center justify-between w-full min-w-full h-screen">
        
      {otpStep ? <Otp /> : (
          <PhoneNumber />
      )}

            <DefaultButton background="#1B1464" onClick={() => alert('')}>ورود</DefaultButton>
    </section>
  );
};

export default page;
