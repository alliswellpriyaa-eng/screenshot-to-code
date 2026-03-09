'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, Download, Copy, Code, Eye, Loader2, Sparkles, HelpCircle, X, AlertCircle } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import InstructionsModal from './components/InstructionsModal';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const SUPPORTED_FORMATS = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif'];

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [framework, setFramework] = useState<'react' | 'html'>('react');
  const [isGenerating, setIsGenerating] = useState(false);
  const [view, setView] = useState<'code' | 'preview'>('code');
  const [copySuccess, setCopySuccess] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Show instructions on first visit
  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedBefore');
    if (!hasVisited) {
      setShowInstructions(true);
      localStorage.setItem('hasVisitedBefore', 'true');
    }
  }, []);

  const validateAndProcessFile = (file: File) => {
    setError(null);

    // Validate file type
    if (!SUPPORTED_FORMATS.includes(file.type)) {
      setError(`Unsupported file format. Please upload PNG, JPG, WebP, or GIF images.`);
      return false;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setError(`File size exceeds 5MB limit. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
      return false;
    }

    const reader = new FileReader();
    reader.onloadstart = () => {
      setProgress('Reading image...');
    };
    reader.onloadend = () => {
      setImage(reader.result as string);
      setGeneratedCode('');
      setProgress('');
      setError(null);
    };
    reader.onerror = () => {
      setError('Failed to read the image file. Please try again.');
      setProgress('');
    };
    reader.readAsDataURL(file);
    return true;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const generateCode = async () => {
    if (!image) return;

    setIsGenerating(true);
    setError(null);
    setProgress('Analyzing image...');

    try {
      setProgress('Sending to AI...');
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image, framework }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Failed to generate code');
      }

      if (data.code) {
        setProgress('Code generated successfully!');
        setGeneratedCode(data.code);
        setView('code');
        setTimeout(() => setProgress(''), 2000);
      } else {
        throw new Error('No code returned from API');
      }
    } catch (error) {
      console.error('Generation error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

      // Provide user-friendly error messages
      if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
        setError('API authentication failed. Please check your Anthropic API key in .env.local');
      } else if (errorMessage.includes('credit') || errorMessage.includes('quota')) {
        setError('API credit limit reached. Please check your Anthropic account balance.');
      } else if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        setError('Network error. Please check your internet connection and try again.');
      } else if (errorMessage.includes('timeout')) {
        setError('Request timed out. The image might be too complex. Please try a simpler screenshot.');
      } else {
        setError(`Failed to generate code: ${errorMessage}`);
      }
    } finally {
      setIsGenerating(false);
      if (error) {
        setProgress('');
      }
    }
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(generatedCode);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const downloadCode = () => {
    const blob = new Blob([generatedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = framework === 'react' ? 'Component.tsx' : 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Screenshot to Code</h1>
                <p className="text-sm text-gray-400">AI-powered design to code conversion</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowInstructions(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                aria-label="Open help instructions"
              >
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
                <span className="hidden sm:inline">Help</span>
              </button>
              <label htmlFor="framework-select" className="sr-only">Select framework</label>
              <select
                id="framework-select"
                value={framework}
                onChange={(e) => setFramework(e.target.value as 'react' | 'html')}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="react">React + Tailwind</option>
                <option value="html">HTML + Tailwind</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Error Display */}
      {error && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-200 font-medium">Error</p>
              <p className="text-red-300 text-sm mt-1">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 transition-colors"
              aria-label="Dismiss error"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Progress Indicator */}
      {progress && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-blue-900/50 border border-blue-500 rounded-lg p-4 flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
            <p className="text-blue-200">{progress}</p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-180px)]">
          {/* Left Panel - Upload & Preview */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 flex-1 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">Upload Design</h2>

              {!image ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-gray-700/30 transition-all"
                >
                  <Upload className="w-16 h-16 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-300 mb-2">
                    Drop your screenshot here
                  </p>
                  <p className="text-sm text-gray-500">
                    or click to browse (PNG, JPG, WebP)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    aria-label="Upload image file"
                  />
                </div>
              ) : (
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex-1 relative rounded-lg overflow-hidden bg-gray-900">
                    <img
                      src={image}
                      alt="Uploaded"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-2"
                      aria-label="Change uploaded image"
                    >
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      Change Image
                    </button>
                    <button
                      onClick={generateCode}
                      disabled={isGenerating}
                      className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      aria-label={isGenerating ? 'Generating code, please wait' : 'Generate code from image'}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Generate Code
                        </>
                      )}
                    </button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    aria-label="Upload image file"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code & Preview */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-800 rounded-xl border border-gray-700 flex-1 flex flex-col overflow-hidden">
              {/* Tabs */}
              <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => setView('code')}
                    aria-pressed={view === 'code'}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      view === 'code'
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Code className="w-4 h-4" aria-hidden="true" />
                    Code
                  </button>
                  <button
                    onClick={() => setView('preview')}
                    disabled={!generatedCode}
                    aria-pressed={view === 'preview'}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                      view === 'preview'
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Preview
                  </button>
                </div>

                {generatedCode && (
                  <div className="flex gap-2">
                    <button
                      onClick={copyCode}
                      className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      {copySuccess ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      onClick={downloadCode}
                      className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto">
                {!generatedCode ? (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Upload an image and click &quot;Generate Code&quot;</p>
                      <p className="text-sm mt-2">Your code will appear here</p>
                    </div>
                  </div>
                ) : view === 'code' ? (
                  <SyntaxHighlighter
                    language={framework === 'react' ? 'typescript' : 'html'}
                    style={vscDarkPlus}
                    customStyle={{
                      margin: 0,
                      padding: '1.5rem',
                      background: 'transparent',
                      fontSize: '0.875rem',
                    }}
                    showLineNumbers
                  >
                    {generatedCode}
                  </SyntaxHighlighter>
                ) : (
                  <div className="p-6 bg-white h-full">
                    {framework === 'react' ? (
                      <div className="text-gray-900">
                        <p className="mb-4 text-sm text-gray-600">
                          Live preview for React components requires a runtime environment.
                          Copy the code and paste it into your React project to see it in action.
                        </p>
                        <div className="bg-gray-100 p-4 rounded border border-gray-300">
                          <pre className="text-sm whitespace-pre-wrap">{generatedCode}</pre>
                        </div>
                      </div>
                    ) : (
                      <iframe
                        srcDoc={generatedCode}
                        className="w-full h-full border-0"
                        sandbox="allow-scripts"
                        title="Preview"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions Modal */}
      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} />
    </main>
  );
}
