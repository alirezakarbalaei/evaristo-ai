'use client'
import React, { useEffect, useState } from 'react'
import { continueConversation, Message } from "@/app/actions/llmConnector";
import { readStreamableValue } from "ai/rsc";
import Image from "next/image";
import { Button, IconButton, TextField } from "@mui/material";
import { MdSend } from "react-icons/md";
import Typography from "@/components/Typography";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { MdOutlineThumbUp as ThumbsUpIcon, MdOutlineThumbDownOffAlt as ThumbsDownIcon, MdOutlineReportGmailerrorred as ReportIcon } from "react-icons/md";

const Conversations = () => {

    const [conversation, setConversation] = useState<Message[]>([]);
    const [input, setInput] = useState<string>("");
  
    useEffect(() => {
      console.log("conversation: ", conversation);
    }, [conversation]);


    const messagesHandler = async () => {

      setConversation([
        { role: "user", content: input }
      ])
              
      const { messages, newMessage } = await continueConversation([
        ...conversation,
        { role: "user", content: input }
      ]);
      setInput("")

      let textContent = "";

      for await (const delta of readStreamableValue(newMessage)) {
        textContent = `${textContent}${delta}`;

        setConversation([
          ...messages,
          { role: "assistant", content: textContent },
        ]);
      }
    }

  return (
    <div className="relative w-full h-full flex flex-col gap-[10px]">
        <div className="relative overflow-auto flex flex-col flex-2 flex-grow gap-[10px] h-full rounded-[10px] p-4">
          {conversation.map((message, idx) => (
            <div
            key={idx}
              className={cn("flex text-white rounded-[8px] p-2", {
                "flex justify-end me-0 w-fit bg-[#4b4b4b]": message.role === "user",
                "bg-brand-secondary": message.role === "assistant",
              })}
            >
              <div className="relative flex flex-col w-full">
                {message.role === "assistant" ? (
                  <div className="relative flex items-center gap-2 h-fit w-fit">
                    <div className="relative w-[40px] h-[40px] bg-brand-primary rounded-full">
                      <Image
                        src={"/icons/signs/sign.png"}
                        fill
                        alt="assistant-avatar"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <Typography size="s20ToS16">Evaristo</Typography>
                      <Typography size="s18ToS14">{message.role}</Typography>
                    </div>
                  </div>
                ) : null}
                <Typography size="s20ToS16">
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </Typography>
                <div className='relative w-full flex justify-end' >
                    <div className={cn('relative w-fit mt-2 gap-2 shadow-[0_1px_3px_rgba(255,255,255,0.5)] h-[30px] rounded-[10px]',{
                        'flex': message.role === 'assistant',
                        'hidden': message.role !== 'assistant',
                    })} >
                    <Button>
                            <ThumbsDownIcon size={20} color='#f5f5f5' />
                        </Button>
                        <Button>
                            <ThumbsUpIcon size={20} color='#f5f5f5' />
                        </Button>
                        <Button>
                            <ReportIcon size={20} color='#f5f5f5' />
                        </Button>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative flex flex-1 md:w-[70%] mx-auto rounded-[10px] p-3 ">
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
            onClick={messagesHandler}
          >
            <MdSend />
          </IconButton>
        </div>
      </div>
  )
}

export default Conversations