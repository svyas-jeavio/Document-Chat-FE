"use client";

import { Viewer, Worker } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { Trash2 } from "lucide-react";

interface PdfViewerProps {
  file: File | null;
  onReset: () => void; // callback to remove PDF
}

const PdfViewer = ({ file, onReset }: PdfViewerProps) => {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  if (!file) return null;

  // Convert File to object URL
  const fileUrl = URL.createObjectURL(file);

  return (
    <div className="h-full w-full flex flex-col">
      {/* PDF Viewer */}
      <div className="flex-1 border rounded-lg overflow-hidden">
        <Worker workerUrl="https://unpkg.com/pdfjs-dist@2.16.105/build/pdf.worker.min.js">
          <Viewer fileUrl={fileUrl} plugins={[defaultLayoutPluginInstance]} />
        </Worker>
      </div>

      {/* Reset button */}
      <button
        onClick={onReset}
        className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lgtransition"
      >
        <Trash2 className="w-4 h-4" />
        Remove PDF
      </button>
    </div>
  );
};

export default PdfViewer;
