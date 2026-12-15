import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, Loader2 } from 'lucide-react';

interface FileUploaderProps {
  onFileLoaded: (payload: {
    fileName: string;
    fileSize: number;
    fileType: string;
    textContent: string;
    pdfBase64?: string;
  }) => void;
  onClearFile: () => void;
  uploadedFileInfo: {
    fileName: string;
    fileSize: number;
    fileType: string;
    previewSnippet: string;
  } | null;
  disabled?: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  onFileLoaded,
  onClearFile,
  uploadedFileInfo,
  disabled = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const processFile = async (file: File) => {
    setErrorMessage(null);

    const validExtensions = ['.pdf', '.txt', '.md'];
    const hasValidExt = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isTXT = file.type.startsWith('text/') || file.name.toLowerCase().endsWith('.txt') || file.name.toLowerCase().endsWith('.md');

    if (!hasValidExt && !isPDF && !isTXT) {
      setErrorMessage('Unsupported file format. Please upload a PDF (.pdf) or Plain Text (.txt, .md) file.');
      return;
    }

    // Limit to 20MB
    if (file.size > 20 * 1024 * 1024) {
      setErrorMessage('File size exceeds the 20MB limit. Please upload a smaller document.');
      return;
    }

    setIsProcessing(true);

    try {
      if (isTXT) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = (e.target?.result as string) || '';
          onFileLoaded({
            fileName: file.name,
            fileSize: file.size,
            fileType: 'TXT Document',
            textContent: text,
          });
          setIsProcessing(false);
        };
        reader.onerror = () => {
          setErrorMessage('Failed to read the text file.');
          setIsProcessing(false);
        };
        reader.readAsText(file);
      } else if (isPDF) {
        // Read as base64 data for Gemini multimodal document processing
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          // Format: data:application/pdf;base64,...
          const base64Data = result.split(',')[1] || '';
          
          onFileLoaded({
            fileName: file.name,
            fileSize: file.size,
            fileType: 'PDF Document',
            textContent: `[PDF Document: ${file.name} (${formatFileSize(file.size)}) ready for multimodal parsing]`,
            pdfBase64: base64Data,
          });
          setIsProcessing(false);
        };
        reader.onerror = () => {
          setErrorMessage('Failed to process the PDF document.');
          setIsProcessing(false);
        };
        reader.readAsDataURL(file);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error processing file.');
      setIsProcessing(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.txt,.md,text/plain,application/pdf"
        className="hidden"
        onChange={handleFileInputChange}
        disabled={disabled}
      />

      {uploadedFileInfo ? (
        <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm break-all">
                    {uploadedFileInfo.fileName}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {uploadedFileInfo.fileType} • {formatFileSize(uploadedFileInfo.fileSize)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClearFile}
                disabled={disabled}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200/60 transition-colors"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 p-3 bg-white rounded-lg border border-blue-100 text-xs text-slate-600 line-clamp-4 font-mono leading-relaxed">
              {uploadedFileInfo.previewSnippet}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs pt-3 border-t border-blue-200/60 text-blue-700 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Document parsed and ready for FAQ generation</span>
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-blue-600 hover:underline cursor-pointer"
            >
              Replace
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center cursor-pointer transition-all min-h-[260px] ${
            isDragging
              ? 'border-blue-500 bg-blue-50/60 scale-[0.99]'
              : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/20'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-3" />
              <p className="text-sm font-semibold text-slate-800">Reading and extracting document...</p>
              <p className="text-xs text-slate-500 mt-1">Extracting text and encoding for AI ingestion</p>
            </div>
          ) : (
            <>
              <div className="w-14 h-14 rounded-2xl bg-blue-100/80 text-blue-600 flex items-center justify-center mb-4 shadow-xs">
                <UploadCloud className="w-7 h-7" />
              </div>
              <h4 className="font-semibold text-slate-900 text-base">
                Drop your document here
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                or <span className="text-blue-600 font-semibold underline underline-offset-2">Browse files</span> from your computer
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                <span className="px-2 py-0.5 rounded bg-slate-200/60 text-slate-600 font-mono">PDF</span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded bg-slate-200/60 text-slate-600 font-mono">TXT</span>
                <span>•</span>
                <span>Up to 20MB</span>
              </div>
            </>
          )}
        </div>
      )}

      {errorMessage && (
        <div className="mt-3 p-3 rounded-lg bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-700">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
