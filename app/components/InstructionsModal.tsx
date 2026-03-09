'use client';

import React from 'react';
import { X, Upload, Image, Code, Download, CheckCircle, AlertCircle } from 'lucide-react';

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InstructionsModal({ isOpen, onClose }: InstructionsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">How to Use Screenshot to Code</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Start */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Quick Start Guide
            </h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <span><strong>Upload a screenshot</strong> of any design, mockup, or UI you want to convert to code</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <span><strong>Choose your framework</strong> - React (with TypeScript and Tailwind) or HTML (with Tailwind CDN)</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <span><strong>Click Generate Code</strong> and wait for AI to analyze and create your code</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                <span><strong>Preview, copy, or download</strong> the generated code for your project</span>
              </li>
            </ol>
          </section>

          {/* Features */}
          <section className="bg-blue-50 rounded-lg p-5">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <Upload className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Easy Upload</h4>
                  <p className="text-sm text-gray-600">Drag and drop or click to upload any design screenshot</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Image className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">AI Vision</h4>
                  <p className="text-sm text-gray-600">Powered by Claude Sonnet 4.5 for accurate analysis</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Code className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Clean Code</h4>
                  <p className="text-sm text-gray-600">Production-ready, semantic, and well-structured code</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Download className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Export Options</h4>
                  <p className="text-sm text-gray-600">Copy to clipboard or download as a file</p>
                </div>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Tips for Best Results
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Use high-resolution screenshots for better accuracy</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Ensure the entire component or page is visible in the screenshot</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Remove any sensitive or personal information before uploading</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Choose React for component-based projects, HTML for standalone pages</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Review and customize the generated code to match your exact needs</span>
              </li>
            </ul>
          </section>

          {/* Supported Formats */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Supported Image Formats</h3>
            <div className="flex flex-wrap gap-2">
              {['PNG', 'JPG', 'JPEG', 'WebP', 'GIF'].map((format) => (
                <span
                  key={format}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                >
                  {format}
                </span>
              ))}
            </div>
          </section>

          {/* Troubleshooting */}
          <section className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-amber-600" />
              Troubleshooting
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li><strong>Generation takes too long?</strong> Complex designs may take 10-30 seconds. Please be patient.</li>
              <li><strong>Code not matching design?</strong> Try a clearer screenshot or adjust the image quality.</li>
              <li><strong>API key errors?</strong> Make sure your Anthropic API key is properly configured in .env.local</li>
              <li><strong>Upload failed?</strong> Check that your image is under 5MB and in a supported format.</li>
            </ul>
          </section>

          {/* Framework Info */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Framework Options</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">React + TypeScript</h4>
                <p className="text-sm text-gray-600 mb-2">Best for:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Modern web applications</li>
                  <li>• Component-based projects</li>
                  <li>• TypeScript environments</li>
                  <li>• Next.js, Vite, or CRA projects</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">HTML + Tailwind CDN</h4>
                <p className="text-sm text-gray-600 mb-2">Best for:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Static websites</li>
                  <li>• Landing pages</li>
                  <li>• Quick prototypes</li>
                  <li>• No build process needed</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
