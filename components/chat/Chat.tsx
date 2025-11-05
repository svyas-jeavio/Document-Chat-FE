"use client";

import ChatInput from "./ChatInput";
import ChatLanding from "./ChatLanding";
import ChatScrollArea from "./ChatScrollArea";
import { useChatHandler } from "./hooks/useChatHandler";

interface ChatProps {
  pdfFile: File | null;
  onFileUpload: (file: File) => void; // <-- add this
}

export default function Chat({ pdfFile, onFileUpload }: ChatProps) {
  const { messages, isLoading, handleSend } = useChatHandler();

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {messages.length === 0 && !pdfFile ? (
        <ChatLanding
          onSend={handleSend}
          onFileUpload={onFileUpload} // <- call Home's setter
        />
      ) : (
        <div className="flex flex-col flex-1 h-full overflow-hidden">
          <div className="flex-1 flex justify-center overflow-hidden">
            <div className="w-full max-w-4xl flex flex-col h-full overflow-hidden">
              <ChatScrollArea messages={messages} isLoading={isLoading} />
            </div>
          </div>

          <div className="max-w-4xl mx-auto w-full px-0 sm:px-6 pb-6">
            <ChatInput onSend={(msg) => handleSend(msg)} />
          </div>
        </div>
      )}
    </div>
  );
}
