"use client";

import { useUser } from "@auth0/nextjs-auth0";
import { useEffect, useState } from "react";
import TopBar from "../../../components/topbar/topbar";
import Chat from "@/components/chat/Chat";
import dynamic from "next/dynamic";

// Client-only PDFViewer import
const PDFViewer = dynamic(() => import("@/components/PDFViewer"), {
  ssr: false,
});

export default function Home() {
  const { user, isLoading, error } = useUser();
  const [data, setData] = useState<any>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  useEffect(() => {
    fetch("/api/me")
      .then((res) => res.json())
      .then(setData);
  }, []);

  // Reset handler to clear PDF and chat
  const handleReset = () => {
    setUploadedFile(null);
    // Optionally, you can clear chat messages if Chat supports a clearMessages prop
  };

  return (
    <div className="min-h-screen w-full text-neutral-100">
      <div className="w-[calc(100vw-16px)] mx-auto px-6 py-6 h-[calc(100vh-16px)] flex flex-col gap-6">
        <TopBar />

        {/* Two-column layout */}
        <div className="flex flex-1 gap-4 overflow-hidden">
          {/* Left: PDF viewer */}
          {uploadedFile && (
            <div className="w-1/2 bg-neutral-900 rounded-lg p-4 overflow-auto">
              <PDFViewer file={uploadedFile} onReset={handleReset} />
            </div>
          )}

          {/* Right: Chat */}
          <div className="flex-1 rounded-lg p-4 flex flex-col">
            <Chat pdfFile={uploadedFile} onFileUpload={setUploadedFile} />
          </div>
        </div>
      </div>
    </div>
  );
}
