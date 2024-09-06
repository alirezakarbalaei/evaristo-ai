"use client";

import ConversationsSidebar from "@/components/AppBars/SideBars/ConversationsSidebar";
import Conversations from "@/components/Conversations/Conversations";
import { useEffect, useState } from "react";


export default function Home() {


  return (
    <div className="flex w-full gap-2 h-screen">
      <ConversationsSidebar />
      <Conversations />
    </div>
  );
}
