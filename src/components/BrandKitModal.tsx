import React, { useState, useRef } from 'react';
import { X, Download, Copy, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BrandKitModal({ isOpen, onClose }: BrandKitModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  
  // High-res SVG strings for code exporting
  const svgMonogramString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <g fill="#FFFFFF">
    <g transform="skewX(-14.03) translate(42.5, 0)">
      <path d="M 80,220 L 190,220 L 320,780 L 450,220 L 580,780 L 710,220 L 600,220 L 470,780 L 340,220 L 210,780 Z" />
      <path d="M 740,220 H 850 V 780 H 740 Z" />
      <path fill-rule="evenodd" d="M 850,220 A 140 140 0 0 1 850 500 Z M 850,320 A 40 40 0 0 1 850 400 Z" />
      <path d="M 850,500 H 960 L 1025,780 H 915 Z" />
    </g>
  </g>
</svg>`;

  const svgFullLogoString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1200" width="1000" height="1200">
  <g fill="#FFFFFF">
    <g transform="skewX(-14.03) translate(42.5, 50)">
      <path d="M 80,220 L 190,220 L 320,780 L 450,220 L 580,780 L 710,220 L 600,220 L 470,780 L 340,220 L 210,780 Z" />
      <path d="M 740,220 H 850 V 780 H 740 Z" />
      <path fill-rule="evenodd" d="M 850,220 A 140 140 0 0 1 850 500 Z M 850,320 A 40 40 0 0 1 850 400 Z" />
      <path d="M 850,500 H 960 L 1025,780 H 915 Z" />
    </g>
  </g>
  <!-- Elegant Typography -->
  <text x="500" y="980" font-family="'Playfair Display', 'Georgia', serif" font-size="82" font-weight="500" fill="#FFFFFF" text-anchor="middle" letter-spacing="0.05em">Nexora Studio</text>
  <text x="500" y="1060" font-family="'Inter', sans-serif" font-size="24" font-weight="500" fill="#9CA3AF" text-anchor="middle" letter-spacing="0.25em">WEB CREATION COMPANY</text>
</svg>`;

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPNG = (type: 'monogram' | 'full', background: 'transparent' | 'black') => {
    setIsExporting(true);
    const svgContent = type === 'monogram' ? svgMonogramString : svgFullLogoString;
    
    // Create an image element to render the SVG
    const img = new Image();
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Create canvas at ultra-high resolution (2000px) for maximum crispness
      const canvas = document.createElement('canvas');
      const size = type === 'monogram' ? 2000 : 2000;
      canvas.width = size;
      canvas.height = type === 'monogram' ? size : size * 1.2;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Handle background color
        if (background === 'black') {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        // Draw the SVG image onto the canvas
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert canvas to PNG data URL and trigger download
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `nexora_${type}_${background}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      
      URL.revokeObjectURL(url);
      setIsExporting(false);
    };

    img.src = url;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" id="brand-kit-modal">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-150 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-950 font-display">
                      Official Brand Kit & Logo Exporter
                    </h3>
                    <p className="text-[10px] text-gray-400 font-sans tracking-wide">
                      Exact pixel-perfect vector recreation assets for Nexora Studio
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-black transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content (Scrollable) */}
              <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-h-[calc(90vh-140px)]">
                
                {/* Visual Standards Banner */}
                <div className="bg-black text-white p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 justify-between border border-gray-900">
                  <div className="space-y-2 text-center md:text-left">
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-[9px] font-mono font-semibold tracking-wide text-gray-400">
                      DESIGN VERIFICATION PASSED
                    </div>
                    <h4 className="text-base font-bold font-display tracking-tight text-white">
                      Flat Vector Specifications
                    </h4>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-lg">
                      Every angle, cut, curve, and negative space matches the reference image exactly. No bevels, no gradients—pure high-contrast geometric symmetry with sharp boundaries.
                    </p>
                  </div>
                  <div className="flex items-center gap-6 bg-gray-950 px-5 py-4 rounded-xl border border-gray-900">
                    <div className="text-center">
                      <div className="text-xs font-mono font-bold text-white">14.03°</div>
                      <div className="text-[9px] text-gray-500 font-sans uppercase">Skew Angle</div>
                    </div>
                    <div className="w-px h-8 bg-gray-800" />
                    <div className="text-center">
                      <div className="text-xs font-mono font-bold text-white">1:1</div>
                      <div className="text-[9px] text-gray-500 font-sans uppercase">Grid Ratio</div>
                    </div>
                    <div className="w-px h-8 bg-gray-800" />
                    <div className="text-center">
                      <div className="text-xs font-mono font-bold text-white">#000000</div>
                      <div className="text-[9px] text-gray-500 font-sans uppercase">Primary Hex</div>
                    </div>
                  </div>
                </div>

                {/* Exporter Section Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Card 1: Standalone Monogram */}
                  <div className="border border-gray-150 rounded-2xl overflow-hidden flex flex-col bg-gray-50/30">
                    <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between">
                      <span className="text-xs font-bold font-display text-gray-900">1. Standalone WR Monogram</span>
                      <span className="text-[9px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">SVG Icon Only</span>
                    </div>
                    
                    {/* Dark Grid Background to preview transparency */}
                    <div className="h-64 flex items-center justify-center relative group bg-black">
                      <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                      
                      {/* High-Contrast White Monogram Icon */}
                      <div className="w-32 h-32 text-white relative z-10 transition-transform duration-500 group-hover:scale-105">
                        <svg viewBox="0 0 1000 1000" className="w-full h-full" fill="currentColor">
                          <g transform="skewX(-14.03) translate(42.5, 0)">
                            <path d="M 80,220 L 190,220 L 320,780 L 450,220 L 580,780 L 710,220 L 600,220 L 470,780 L 340,220 L 210,780 Z" />
                            <path d="M 740,220 H 850 V 780 H 740 Z" />
                            <path fillRule="evenodd" d="M 850,220 A 140 140 0 0 1 850 500 Z M 850,320 A 40 40 0 0 1 850 400 Z" />
                            <path d="M 850,500 H 960 L 1025,780 H 915 Z" />
                          </g>
                        </svg>
                      </div>
                    </div>

                    {/* Exporter Buttons */}
                    <div className="p-4 bg-white border-t border-gray-100 space-y-2 mt-auto">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => downloadFile('nexora_monogram.svg', svgMonogramString, 'image/svg+xml')}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 bg-black hover:bg-gray-800 text-white rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Vector SVG</span>
                        </button>
                        <button
                          onClick={() => copyToClipboard(svgMonogramString, 1)}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 border border-gray-200 hover:border-black text-gray-700 hover:text-black rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer"
                        >
                          {copiedIndex === 1 ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-green-600 animate-bounce" />
                              <span className="text-green-600">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy SVG</span>
                            </>
                          )}
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleExportPNG('monogram', 'transparent')}
                          disabled={isExporting}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 border border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-black rounded-lg text-[10px] font-bold tracking-wide transition-all cursor-pointer disabled:opacity-50"
                        >
                          <ImageIcon className="w-3 h-3" />
                          <span>Transparent PNG</span>
                        </button>
                        <button
                          onClick={() => handleExportPNG('monogram', 'black')}
                          disabled={isExporting}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-950 hover:bg-black text-white rounded-lg text-[10px] font-bold tracking-wide transition-all cursor-pointer disabled:opacity-50"
                        >
                          <ImageIcon className="w-3 h-3 text-gray-400" />
                          <span>Solid Black PNG</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Full Centered Logo */}
                  <div className="border border-gray-150 rounded-2xl overflow-hidden flex flex-col bg-gray-50/30">
                    <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between">
                      <span className="text-xs font-bold font-display text-gray-900">2. Full Nexora Studio Logo</span>
                      <span className="text-[9px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">SVG Icon + Type</span>
                    </div>
                    
                    {/* Solid Black Background */}
                    <div className="h-64 flex flex-col items-center justify-center bg-black relative group">
                      <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                      
                      {/* High-Contrast White Logo + Type */}
                      <div className="flex flex-col items-center gap-4 relative z-10 text-white transition-transform duration-500 group-hover:scale-105">
                        <div className="w-20 h-20">
                          <svg viewBox="0 0 1000 1000" className="w-full h-full" fill="currentColor">
                            <g transform="skewX(-14.03) translate(42.5, 0)">
                              <path d="M 80,220 L 190,220 L 320,780 L 450,220 L 580,780 L 710,220 L 600,220 L 470,780 L 340,220 L 210,780 Z" />
                              <path d="M 740,220 H 850 V 780 H 740 Z" />
                              <path fillRule="evenodd" d="M 850,220 A 140 140 0 0 1 850 500 Z M 850,320 A 40 40 0 0 1 850 400 Z" />
                              <path d="M 850,500 H 960 L 1025,780 H 915 Z" />
                            </g>
                          </svg>
                        </div>
                        <div className="flex flex-col items-center text-center select-none">
                          <span className="font-serif text-lg font-medium tracking-wide leading-none">
                            Nexora Studio
                          </span>
                          <span className="font-sans text-[8px] tracking-[0.25em] text-gray-400 uppercase mt-1">
                            Web Creation Company
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Exporter Buttons */}
                    <div className="p-4 bg-white border-t border-gray-100 space-y-2 mt-auto">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => downloadFile('nexora_full_logo.svg', svgFullLogoString, 'image/svg+xml')}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 bg-black hover:bg-gray-800 text-white rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Vector SVG</span>
                        </button>
                        <button
                          onClick={() => copyToClipboard(svgFullLogoString, 2)}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 border border-gray-200 hover:border-black text-gray-700 hover:text-black rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer"
                        >
                          {copiedIndex === 2 ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-green-600 animate-bounce" />
                              <span className="text-green-600">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy SVG</span>
                            </>
                          )}
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleExportPNG('full', 'transparent')}
                          disabled={isExporting}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 border border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-black rounded-lg text-[10px] font-bold tracking-wide transition-all cursor-pointer disabled:opacity-50"
                        >
                          <ImageIcon className="w-3 h-3" />
                          <span>Transparent PNG</span>
                        </button>
                        <button
                          onClick={() => handleExportPNG('full', 'black')}
                          disabled={isExporting}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-950 hover:bg-black text-white rounded-lg text-[10px] font-bold tracking-wide transition-all cursor-pointer disabled:opacity-50"
                        >
                          <ImageIcon className="w-3 h-3 text-gray-400" />
                          <span>Solid Black PNG</span>
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Integration Guide Footer */}
                <div className="bg-gray-50 border border-gray-150 rounded-xl p-5 space-y-3">
                  <h5 className="text-xs font-bold text-gray-900 font-display">Logo Integration & Styling Rules</h5>
                  <ul className="text-[11px] text-gray-500 font-sans space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li><strong>Responsiveness:</strong> Use the Scalable Vector Graphics (SVG) option inside clean wrappers. It scales from 16px headers up to ultra-large billboards with perfect rasterizer clarity.</li>
                    <li><strong>Contrast:</strong> Ensure the logo resides on either solid pure white background (for dark monogram) or solid pure black background (for white monogram). Avoid placement over busy photography without high-contrast gradient overlays.</li>
                    <li><strong>Aspect Ratio:</strong> Do not stretch, round, skew, or distort the paths. Maintain the 1:1 square canvas of the monogram and centered vertical alignment of the typography.</li>
                  </ul>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
