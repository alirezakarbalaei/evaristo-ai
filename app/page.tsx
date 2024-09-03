"use client";

import { useEffect, useState } from "react";
import { continueConversation, Message } from "./actions/llmConnector";
import { readStreamableValue } from "ai/rsc";
import Image from "next/image";
import { IconButton, TextField } from "@mui/material";
import { MdSend } from "react-icons/md";
import Typography from "@/components/Typography";
import { cn } from "@/lib/utils";
import ReactMarkdown from 'react-markdown'

export default function Home() {
  const [conversation, setConversation] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");

  useEffect(() => {
    console.log('conversation: ', conversation)
  },[conversation])

  return (
    <div className="relative w-full h-full flex flex-col">
      <div className="flex flex-col flex-2 flex-grow gap-2 h-full">
        {conversation.map((message, index) => (
          <div className={cn("flex bg-brand-tertiary rounded-[8px] p-2",{
            'flex justify-end me-0 w-fit':message.role === 'user'
          })}>
            <div className="relative flex flex-col">
              { message.role === 'assistant' ? <div className="relative flex items-center gap-2 h-fit w-fit">
                <div className="relative w-[40px] h-[40px] border rounded-full">
                  <Image
                    src={"/icons/signs/sign.png"}
                    fill
                    alt="assistant-avatar"
                  />
                </div>
                <div className="flex flex-col justify-center" >
                  <Typography size="s20ToS16">Evaristo</Typography>
                  <Typography size="s18ToS14">{message.role}</Typography>
                </div>
              </div> : null}
              <Typography size="s20ToS16"><ReactMarkdown>{message.content}</ReactMarkdown></Typography>
            </div>
          </div>
        ))}
      </div>

      <div className="relative flex flex-1">
        <TextField
          type="text"
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
          }}
          fullWidth
          multiline
          label="AI Prompt"
          placeholder="Let's Talk"
        />
        <IconButton
          disabled={input ? false : true}
          onClick={async () => {
            const { messages, newMessage } = await continueConversation([
              ...conversation,
              { role: "user", content: input },
            ]);

            let textContent = "";

            for await (const delta of readStreamableValue(newMessage)) {
              textContent = `${textContent}${delta}`;

              setConversation([
                ...messages,
                { role: "assistant", content: textContent },
              ]);
            }
          }}
        >
          <MdSend />
        </IconButton>
      </div>
    </div>
  );
}
