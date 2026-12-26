import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileJson,
  Layers,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  ARTBOARD_LIST,
  GARMENT_SWATCHES,
  buildFigmaSvg,
  buildWeftDesignTokensJson,
  createInitialFigmaExportState,
  moveLayer,
  svgToDataUrl,
  toggleLayerVisibility,
  type FigmaArtboardId,
  type FigmaExportState,
} from '../utils/figmaSvgBuilder';

interface FigmaExportModalProps {
  open: boolean;
  onClose: () => void;
}

function triggerFileDownload(content: string, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const FigmaExportModal: React.FC<FigmaExportModalProps> = ({
  open,
  onClose,
}) => {
  const [state, setState] = useState<FigmaExportState>(() =>
    createInitialFigmaExportState()
  );
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<'svg' | 'json' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const activeMeta = useMemo(
    () => ARTBOARD_LIST.find((a) => a.id === state.artboard) ?? ARTBOARD_LIST[0],
    [state.artboard]
  );

  const svgString = useMemo(() => buildFigmaSvg(state), [state]);
  const previewSrc = useMemo(() => svgToDataUrl(svgString), [svgString]);
  const activeLayers = state.layersByArtboard[state.artboard];

  const handleSetArtboard = (artboard: FigmaArtboardId) => {
    setState((prev) => ({ ...prev, artboard }));
  };

  const handleToggleLayer = (layerId: string) => {
    setState((prev) => ({
      ...prev,
      layersByArtboard: {
        ...prev.layersByArtboard,
        [prev.artboard]: toggleLayerVisibility(
          prev.layersByArtboard[prev.artboard],
          layerId
        ),
      },
    }));
  };

  const handleMoveLayer = (layerId: string, direction: 'up' | 'down') => {
    setState((prev) => ({
      ...prev,
      layersByArtboard: {
        ...prev.layersByArtboard,
        [prev.artboard]: moveLayer(
          prev.layersByArtboard[prev.artboard],
          layerId,
          direction
        ),
      },
    }));
  };

  const handleCopySvg = async () => {
    try {
      await navigator.clipboard.writeText(svgString);
      setCopiedSvg(true);
      window.setTimeout(() => setCopiedSvg(false), 1800);
    } catch {
      // fallback via temporary textarea for non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = svgString;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSvg(true);
      window.setTimeout(() => setCopiedSvg(false), 1800);
    }
  };

  const handleDownloadSvg = () => {
    triggerFileDownload(svgString, activeMeta.fileName, 'image/svg+xml;charset=utf-8');
    setDownloadFeedback('svg');
    window.setTimeout(() => setDownloadFeedback(null), 1600);
  };

  const handleDownloadTokens = () => {
    const json = buildWeftDesignTokensJson(state);
    triggerFileDownload(json, 'weft-design-tokens.json', 'application/json;charset=utf-8');
    setDownloadFeedback('json');
    window.setTimeout(() => setDownloadFeedback(null), 1600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="figma-export-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-5 bg-[#171513]/58 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1160px] max-h-[92vh] flex flex-col bg-[#FBF8F2] border border-[#171513]/16 shadow-[0_32px_90px_rgba(23,21,19,0.28)] overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-[#171513]/12 flex items-center justify-between gap-2.5 sm:gap-4 bg-[#F6F1E7]">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 bg-[#171513] text-[#F6F1E7] shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="figma-export-title"
                    className="font-display font-extrabold text-[15.5px] sm:text-[21px] leading-tight tracking-[-0.02em] text-[#171513]"
                  >
                    Figma Export Studio
                  </h2>
                  <p className="font-mono text-[10px] sm:text-[11px] leading-[1.35] text-[#524C44]">
                    Editable SVG layers · W3C Tokens JSON
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Figma Export Studio"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#171513]/20 bg-[#FBF8F2] text-[#171513] hover:border-[#C2411A] hover:text-[#C2411A] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Artboard Switcher */}
            <div className="shrink-0 px-4 sm:px-7 py-2.5 sm:py-3 border-b border-[#171513]/12 flex flex-wrap items-center justify-between gap-2 sm:gap-3 bg-[#FBF8F2]">
              <div
                role="group"
                aria-label="Select Figma artboard"
                className="flex flex-nowrap items-center gap-1 p-1 bg-[#ECE4D5] border border-[#171513]/12 overflow-x-auto max-w-full"
              >
                {ARTBOARD_LIST.map((board) => {
                  const active = board.id === state.artboard;
                  return (
                    <button
                      key={board.id}
                      type="button"
                      onClick={() => handleSetArtboard(board.id)}
                      aria-pressed={active}
                      className={`shrink-0 px-2.5 sm:px-3 py-1.5 text-[11.5px] sm:text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                        active
                          ? 'bg-[#171513] text-[#F6F1E7]'
                          : 'text-[#524C44] hover:text-[#171513]'
                      }`}
                    >
                      {board.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[10.5px] sm:text-[11px] text-[#524C44] tabular-nums truncate max-w-full">
                {activeMeta.dimensions} px · {activeMeta.fileName}
              </span>
            </div>

            {/* Main Split Workspace */}
            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col lg:grid lg:grid-cols-12">
              {/* Preview Canvas */}
              <div className="shrink-0 lg:shrink lg:col-span-7 xl:col-span-8 bg-[#EFE8DA] p-4 sm:p-6 flex flex-col items-center justify-center gap-3.5 border-b lg:border-b-0 lg:border-r border-[#171513]/12">
                <div className="w-full flex items-center justify-center">
                  <img
                    src={previewSrc}
                    alt={`${activeMeta.label} editable SVG preview`}
                    className="max-w-full max-h-[38vh] lg:max-h-[54vh] w-auto h-auto object-contain border border-[#171513]/14 shadow-[0_14px_38px_rgba(23,21,19,0.1)] bg-[#F6F1E7]"
                  />
                </div>
                <p className="shrink-0 text-[11.5px] sm:text-[12px] leading-[1.5] text-[#524C44] text-center max-w-[540px]">
                  Note: <span className="font-mono">.fig</span> is a proprietary binary format. Exported SVGs use named{' '}
                  <span className="font-mono">&lt;g&gt;</span> groups and live{' '}
                  <span className="font-mono">&lt;text&gt;</span> nodes that open as editable layers when dragged or pasted (<span className="font-mono">⌘V / Ctrl+V</span>) into Figma.
                </p>
              </div>

              {/* Inspector Panel */}
              <div className="shrink-0 lg:shrink lg:col-span-5 xl:col-span-4 p-4 sm:p-6 space-y-6 bg-[#FBF8F2] lg:overflow-y-auto">
                {/* Layers Stack */}
                <div>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#C2411A] mb-3">
                    Layers (bottom → top z-order)
                  </h3>
                  <ul className="divide-y divide-[#171513]/10 border border-[#171513]/12 bg-[#F6F1E7]">
                    {activeLayers.map((layer, index) => (
                      <li
                        key={layer.id}
                        className="px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleLayer(layer.id)}
                          aria-pressed={layer.visible}
                          aria-label={`${layer.visible ? 'Hide' : 'Show'} layer ${layer.label}`}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                        >
                          {layer.visible ? (
                            <Eye className="w-3.5 h-3.5 text-[#171513] shrink-0" aria-hidden="true" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-[#524C44]/60 shrink-0" aria-hidden="true" />
                          )}
                          <span
                            className={`text-[13px] truncate ${
                              layer.visible
                                ? 'text-[#171513] font-medium'
                                : 'text-[#524C44] line-through'
                            }`}
                          >
                            {layer.label}
                          </span>
                        </button>

                        <div className="inline-flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveLayer(layer.id, 'down')}
                            disabled={index === 0}
                            aria-label={`Send ${layer.label} backward`}
                            className="w-6 h-6 inline-flex items-center justify-center border border-[#171513]/14 bg-[#FBF8F2] text-[#171513] hover:border-[#C2411A] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                          >
                            <ArrowDown className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveLayer(layer.id, 'up')}
                            disabled={index === activeLayers.length - 1}
                            aria-label={`Bring ${layer.label} forward`}
                            className="w-6 h-6 inline-flex items-center justify-center border border-[#171513]/14 bg-[#FBF8F2] text-[#171513] hover:border-[#C2411A] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                          >
                            <ArrowUp className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Text Copy */}
                <div className="space-y-3 pt-4 border-t border-[#171513]/12">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#C2411A]">
                    Editable Text
                  </h3>
                  <div>
                    <label
                      htmlFor="figma-brand-title"
                      className="block text-[12px] font-medium text-[#524C44] mb-1"
                    >
                      Brand wordmark
                    </label>
                    <input
                      id="figma-brand-title"
                      type="text"
                      value={state.brandTitle}
                      onChange={(e) =>
                        setState((prev) => ({ ...prev, brandTitle: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-[#F6F1E7] border border-[#171513]/20 text-[13px] text-[#171513] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                    />
                  </div>

                  {state.artboard === 'hero-frame' && (
                    <>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="figma-h1-1"
                            className="block text-[12px] font-medium text-[#524C44] mb-1"
                          >
                            Headline line 1
                          </label>
                          <input
                            id="figma-h1-1"
                            type="text"
                            value={state.headlineLine1}
                            onChange={(e) =>
                              setState((prev) => ({ ...prev, headlineLine1: e.target.value }))
                            }
                            className="w-full h-9 px-3 bg-[#F6F1E7] border border-[#171513]/20 text-[13px] text-[#171513] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="figma-h1-2"
                            className="block text-[12px] font-medium text-[#524C44] mb-1"
                          >
                            Headline line 2
                          </label>
                          <input
                            id="figma-h1-2"
                            type="text"
                            value={state.headlineLine2}
                            onChange={(e) =>
                              setState((prev) => ({ ...prev, headlineLine2: e.target.value }))
                            }
                            className="w-full h-9 px-3 bg-[#F6F1E7] border border-[#171513]/20 text-[13px] text-[#171513] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="figma-drop-label"
                          className="block text-[12px] font-medium text-[#524C44] mb-1"
                        >
                          Drop pill label
                        </label>
                        <input
                          id="figma-drop-label"
                          type="text"
                          value={state.dropLabel}
                          onChange={(e) =>
                            setState((prev) => ({ ...prev, dropLabel: e.target.value }))
                          }
                          className="w-full h-9 px-3 bg-[#F6F1E7] border border-[#171513]/20 font-mono text-[12px] text-[#171513] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                        />
                      </div>
                    </>
                  )}

                  {state.artboard !== 'design-system' && (
                    <div>
                      <label
                        htmlFor="figma-price"
                        className="block text-[12px] font-medium text-[#524C44] mb-1"
                      >
                        Price label
                      </label>
                      <input
                        id="figma-price"
                        type="text"
                        value={state.priceText}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, priceText: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-[#F6F1E7] border border-[#171513]/20 font-mono text-[12px] text-[#171513] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                      />
                    </div>
                  )}
                </div>

                {/* Color Restyling */}
                <div className="space-y-3.5 pt-4 border-t border-[#171513]/12">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#C2411A]">
                    Colors
                  </h3>

                  <div>
                    <span className="block text-[12px] font-medium text-[#524C44] mb-2">
                      Accent token
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ACCENT_SWATCHES.map((sw) => {
                        const active = state.accentHex.toUpperCase() === sw.hex;
                        return (
                          <button
                            key={sw.hex}
                            type="button"
                            onClick={() =>
                              setState((prev) => ({ ...prev, accentHex: sw.hex }))
                            }
                            aria-pressed={active}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[12px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                              active
                                ? 'border-[#171513] bg-[#ECE4D5] text-[#171513] font-medium'
                                : 'border-[#171513]/18 bg-[#F6F1E7] text-[#524C44] hover:border-[#171513]/50'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-[#171513]/25"
                              style={{ backgroundColor: sw.hex }}
                              aria-hidden="true"
                            />
                            {sw.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {state.artboard !== 'design-system' && (
                    <div>
                      <span className="block text-[12px] font-medium text-[#524C44] mb-2">
                        Garment fill
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {GARMENT_SWATCHES.map((sw) => {
                          const active = state.garmentHex.toUpperCase() === sw.hex;
                          return (
                            <button
                              key={sw.hex}
                              type="button"
                              onClick={() =>
                                setState((prev) => ({ ...prev, garmentHex: sw.hex }))
                              }
                              aria-pressed={active}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[12px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                                active
                                  ? 'border-[#171513] bg-[#ECE4D5] text-[#171513] font-medium'
                                  : 'border-[#171513]/18 bg-[#F6F1E7] text-[#524C44] hover:border-[#171513]/50'
                              }`}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-[#171513]/25"
                                style={{ backgroundColor: sw.hex }}
                                aria-hidden="true"
                              />
                              {sw.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Export Actions */}
            <div className="shrink-0 px-4 sm:px-7 py-3 sm:py-4 border-t border-[#171513]/12 bg-[#F6F1E7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySvg}
                  className="h-10 px-4 border border-[#171513]/22 bg-[#FBF8F2] text-[#171513] hover:border-[#171513] text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                >
                  {copiedSvg ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C2411A]" aria-hidden="true" />
                      Copied SVG
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy SVG for Figma
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTokens}
                  className="h-10 px-4 border border-[#171513]/22 bg-[#FBF8F2] text-[#171513] hover:border-[#171513] text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                >
                  {downloadFeedback === 'json' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C2411A]" aria-hidden="true" />
                      Saved Tokens
                    </>
                  ) : (
                    <>
                      <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
                      Tokens (.json)
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleDownloadSvg}
                className="h-10 px-5 bg-[#C2411A] text-[#FBF8F2] hover:bg-[#171513] hover:text-[#F6F1E7] text-[13px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              >
                {downloadFeedback === 'svg' ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Downloaded .svg
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download .svg
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
