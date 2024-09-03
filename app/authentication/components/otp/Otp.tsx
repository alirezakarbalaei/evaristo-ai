import DefaultButton from "@/components/Buttons/DefaultButton/DefaultButton";
import { PenSvg } from "@/components/svg";
import { Button } from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import OtpInput from "react-otp-input";
import styles from "./Otp.module.scss";

const Otp = () => {
  const [otpValue, setOtpValue] = useState<string>("");
  const hiddenOtpInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    console.log('test')
    if (window) {
      navigator.credentials.get({
        otp: { transport: ['sms'] }
      })
      .then((otp) => {
        if (otp && otp.code) {
          console.log("OTP retrieval successful:", otp.code); // Log the successful OTP retrieval
          setOtpValue(otp.code); // Update the OTP value
          if (hiddenOtpInputRef.current) {
            hiddenOtpInputRef.current.value = otp.code; // Update the hidden input
          }
          console.log("OTP retrieval successful:", otp.code); // Log the successful OTP retrieval
        }
      })
      .catch((error) => {
        console.error("Failed to retrieve OTP:", error);
        if (error.name === "AbortError") {
          console.warn("OTP retrieval was cancelled.");
        } else if (error.name === "NotAllowedError") {
          console.warn("OTP retrieval is not allowed.");
        } else {
          console.warn("An unexpected error occurred during OTP retrieval.");
        }
      });
    }
  }, []);

  return (
    <div className={styles.wrapper}>
      <p>کد فعالسازی به شماره زیر ارسال شده است.</p>
      <div className="flex items-center gap-[8px]">
        <p>09197289072</p>
        <button onClick={() => alert("test")}>
          <PenSvg />
        </button>
      </div>

      <input
        ref={hiddenOtpInputRef}
        type="text"
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength="5"
        pattern="\d{5}"
        style={{ display: 'none' }} // Hide the input field
        onChange={(e) => setOtpValue(e.target.value)} // Update otpValue on input change
      />

      <div
        className="w-full flex flex-row-reverse justify-center items-center"
        style={{
          direction: "ltr",
        }}
      >
        <OtpInput
          value={otpValue}
          onChange={setOtpValue}
          numInputs={5}
          inputStyle="border border-[#D9D9D9] rounded-[8px] h-[60px] min-w-[55.8px]"
          inputType="tel"
          renderSeparator={<span className="mx-[12px]" />}
          renderInput={(props) => <input {...props} />}
        />
      </div>
      <DefaultButton color="#1B1464" variant="text" fontWeight="700">
        دریافت کد
      </DefaultButton>
    </div>
  );
};

export default Otp;