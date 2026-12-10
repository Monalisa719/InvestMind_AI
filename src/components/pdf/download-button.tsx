// ============================================================================
// InvestMind AI — PDF Download Button (Client-Side Only)
// ============================================================================

"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import type { InvestmentState } from "@/types";
import { Button } from "@/components/ui/button";

interface PDFDownloadButtonProps {
  state: InvestmentState;
}

export function PDFDownloadButton({ state }: PDFDownloadButtonProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [PDFDocument, setPDFDocument] = useState<React.ComponentType<{ state: InvestmentState }> | null>(null);

  useEffect(() => {
    setIsMounted(true);
    // Dynamically load document structure to avoid SSR bundler issues
    import("./report-document").then((mod) => {
      setPDFDocument(() => mod.InvestmentReportDocument);
    });
  }, []);

  const handleDownload = async () => {
    if (!PDFDocument || isGenerating) return;

    setIsGenerating(true);
    try {
      // Dynamic import pdf constructor from @react-pdf/renderer
      const { pdf } = await import("@react-pdf/renderer");
      
      // Instantiate and compile the document
      const blob = await pdf(<PDFDocument state={state} />).toBlob();
      
      // Create download anchor link
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `InvestMind_Report_${state.ticker || "Company"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isMounted || !PDFDocument) {
    return (
      <Button variant="outline" disabled className="gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        Preparing PDF...
      </Button>
    );
  }

  return (
    <Button
      onClick={handleDownload}
      disabled={isGenerating}
      className="gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/20"
      id="pdf-download-btn"
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Compiling PDF...
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          Download PDF Report
        </>
      )}
    </Button>
  );
}
