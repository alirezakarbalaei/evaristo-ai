import { GuyTrucksSvg } from "@/components/svg";
import Typography from "@/components/Typography";
import React from "react";

const StepTwo = () => {
  return (
    <div className="flex flex-col items-center" >
      <GuyTrucksSvg />
      <div className="flex flex-col items-center">
        <Typography size="s22ToS14" className="font-[700]">
          متن سمپل برای صفحه آنبردینگ
        </Typography>
        <Typography
          size="s18ToS14"
          className="text-typography-secondary font-[300] leading-[24.18px] text-center mt-[16px] mb-[32px]"
          isBold={false}
        >
          متن سمپل برای صفحه آنبردینگ متن سمپل برای صفحه آنبردینگ
        </Typography>
      </div>
    </div>
  );
};

export default StepTwo;
