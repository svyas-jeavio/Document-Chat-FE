"use client";

import { useState } from "react";
import ChatInput from "./ChatInput";
import { UploadCloud } from "lucide-react"; // optional icon

interface ChatLandingProps {
  onSend: (message: string) => void;
  onFileUpload: (file: File) => void;
}

export default function ChatLanding({
  onSend,
  onFileUpload,
}: ChatLandingProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      onFileUpload(file);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center text-center px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl font-semibold text-foreground">
          Chat with your PDF
        </h1>
        <p className="text-muted-foreground">
          Upload a PDF document and ask questions about its content.
        </p>
      </div>

      {!uploadedFile ? (
        <label
          htmlFor="file-upload"
          className="mt-10 flex flex-col items-center justify-center gap-2 w-full max-w-md mx-auto p-8 border-2 border-dashed border-gray-500 rounded-xl cursor-pointer hover:border-blue-400 transition"
        >
          <UploadCloud className="w-12 h-12 text-muted-foreground" />
          <span className="text-muted-foreground">
            Click or drag a PDF file here to upload
          </span>
          <input
            id="file-upload"
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      ) : (
        <div className="w-full max-w-2xl mt-10">
          <ChatInput onSend={onSend} />
        </div>
      )}
    </div>
  );
}
