import Typography from "@/components/Typography";
import { Button } from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";

const ConversationsSidebar = () => {
    const [authenticated, setAuthenticated] = useState<boolean>(true)

  return (
    <div className="relative overflow-auto flex flex-col p-2 w-[20%] text-white rounded-[10px] bg-brand-secondary ">
       {authenticated === true ? (
                  <Button startIcon={
                    <div className="relative w-[40px] h-[40px] bg-brand-primary rounded-full">
                    <Image
                      src={"/icons/signs/sign.png"}
                      fill
                      alt="assistant-avatar"
                    />
                  </div>
                  } className="relative flex justify-between gap-2 min-w-full">
                    test
                    {/* <div className="flex flex-col justify-center">
                      <Typography size="s18ToS14" className="text-[14px]">Evaristo</Typography>
                      <Typography size="s18ToS14">Profile</Typography>
                    </div> */}
                  </Button>
                ) : null}
    </div>
  );
};

export default ConversationsSidebar;
