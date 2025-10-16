import { Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface FileUploadProps {
  onFileLoad: (content: string, filename: string) => void;
}

export default function FileUpload({ onFileLoad }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.txt')) {
      alert('Please upload a .txt file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      onFileLoad(content, file.name);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-bold mb-4 text-[rgb(7,94,84)]">
            ChatStats
          </h1>
          <p className="text-gray-400 text-lg">
            Analyze your WhatsApp conversations with beautiful visualizations
          </p>
          <p className="text-gray-500 text-sm mt-2">
            100% private • All processing happens in your browser
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative backdrop-blur-xl bg-white/5 border-2 border-dashed rounded-3xl p-12 transition-all duration-300 ${
            isDragging
              ? 'border-[rgb(7,94,84)] bg-[rgb(7,94,84)]/10 scale-105'
              : 'border-gray-700 hover:border-gray-600'
          }`}
        >
          <input
            type="file"
            accept=".txt"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="file-input"
          />

          <div className="text-center">
            <motion.div
              animate={{ y: isDragging ? -10 : 0 }}
              transition={{ duration: 0.3 }}
              className="inline-block mb-6"
            >
              <div className="w-24 h-24 mx-auto rounded-2xl bg-[rgb(7,94,84)] flex items-center justify-center shadow-lg">
                <Upload className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <h2 className="text-2xl font-semibold text-white mb-3">
              {isDragging ? 'Drop your file here' : 'Upload WhatsApp Chat'}
            </h2>

            <p className="text-gray-400 mb-6">
              Drag and drop your chat export file or click to browse
            </p>

            <label
              htmlFor="file-input"
              className="inline-block px-8 py-3 bg-[rgb(7,94,84)] text-white font-medium rounded-xl cursor-pointer hover:shadow-lg hover:bg-[rgb(9,116,104)] transition-all duration-300 hover:scale-105"
            >
              Choose File
            </label>

            <div className="mt-8 pt-8 border-t border-gray-700">
              <p className="text-sm text-gray-500 mb-2">How to export your chat:</p>
              <ol className="text-xs text-gray-600 text-left max-w-md mx-auto space-y-1">
                <li>1. Open WhatsApp and select the chat</li>
                <li>2. Tap the menu (⋮) → More → Export chat</li>
                <li>3. Choose "Without Media"</li>
                <li>4. Upload the .txt file here</li>
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
