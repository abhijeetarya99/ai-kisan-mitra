import React, {useEffect, useRef, useState} from 'react';
import {Camera, RefreshCw, Upload, X} from 'lucide-react';
import {TranslationBundle} from '../data/translations';
import {ProcessedImagePayload, compressDataUrl, processImageFile} from '../utils/imageHelper';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (payload: ProcessedImagePayload) => void;
  t: TranslationBundle['scanner'];
}

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  t,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fallbackInputRef = useRef<HTMLInputElement | null>(null);

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (!isOpen) {
      stopStream();
      setCameraError(null);
      return;
    }

    let cancelled = false;

    async function startCamera() {
      setIsStarting(true);
      setCameraError(null);
      stopStream();

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(t.cameraError);
        setIsStarting(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {facingMode: {ideal: facingMode}, width: {ideal: 1280}, height: {ideal: 960}},
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
        }
      } catch {
        if (!cancelled) {
          setCameraError(t.cameraError);
        }
      } finally {
        if (!cancelled) {
          setIsStarting(false);
        }
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, [isOpen, facingMode, t.cameraError]);

  if (!isOpen) {
    return null;
  }

  const handleCaptureClick = async () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const payload = await compressDataUrl(rawDataUrl, 1400, 0.86);
    stopStream();
    onCapture(payload);
    onClose();
  };

  const handleFallbackFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const payload = await processImageFile(file);
    stopStream();
    onCapture(payload);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-modal-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#DCE7DE] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6EFE8] px-5 py-4">
          <h3 id="camera-modal-title" className="text-base font-semibold text-[#111C15]">
            {t.cameraModalTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#4A6052] transition-colors hover:bg-[#F1F6F2] hover:text-[#111C15]"
            aria-label={t.cameraCancel}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          {cameraError ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#E6EFE8] bg-[#F6FAF6] px-6 py-10 text-center">
              <Camera className="mb-3 h-10 w-10 text-[#15803D]" />
              <p className="mb-5 text-sm leading-relaxed text-[#384D3F]">{cameraError}</p>
              <input
                ref={fallbackInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFallbackFileChange}
              />
              <button
                type="button"
                onClick={() => fallbackInputRef.current?.click()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <Upload className="h-4 w-4" />
                <span>{t.uploadDevice}</span>
              </button>
            </div>
          ) : (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0D1610]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover"
              />
              {isStarting && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-medium text-white">
                  {t.cameraModalTitle}...
                </div>
              )}
            </div>
          )}
        </div>

        {!cameraError && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EFE8] px-5 py-4">
            <button
              type="button"
              onClick={() =>
                setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'))
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DCE7DE] bg-white px-4 py-2 text-sm font-medium text-[#1F3326] transition-colors hover:bg-[#F1F6F2] whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-4 w-4" />
              <span>{t.cameraSwitch}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-[#4A6052] transition-colors hover:bg-[#F1F6F2] whitespace-nowrap shrink-0"
              >
                {t.cameraCancel}
              </button>
              <button
                type="button"
                onClick={handleCaptureClick}
                disabled={isStarting}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Camera className="h-4 w-4" />
                <span>{t.cameraCapture}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
