import React, {useRef, useState} from 'react';
import {Camera, CheckCircle2, Sprout, Upload} from 'lucide-react';
import {CropImageType} from '../types/agriculture';
import {TranslationBundle} from '../data/translations';

interface CropUploadCardProps {
  type: CropImageType;
  sampleUrl: string;
  info: TranslationBundle['uploadTypes']['leaf'];
  scannerLabels: TranslationBundle['scanner'];
  isSelected: boolean;
  uploadedPreviewUrl?: string;
  onSelectFile: (type: CropImageType, file: File) => void;
  onOpenCamera: (type: CropImageType) => void;
  onLoadSample: (type: CropImageType, url: string) => void;
  onSelectSlot: (type: CropImageType) => void;
}

export const CropUploadCard: React.FC<CropUploadCardProps> = ({
  type,
  sampleUrl,
  info,
  scannerLabels,
  isSelected,
  uploadedPreviewUrl,
  onSelectFile,
  onOpenCamera,
  onLoadSample,
  onSelectSlot,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const displayImage = uploadedPreviewUrl || sampleUrl;

  return (
    <div
      onClick={() => onSelectSlot(type)}
      className={`group flex flex-col justify-between rounded-2xl border p-4 transition-colors duration-150 cursor-pointer ${
        isSelected
          ? 'border-[#15803D] bg-[#F2F9F4]'
          : 'border-[#DCE7DE] bg-white hover:border-[#9EC4A8]'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onSelectFile(type, file);
            e.target.value = '';
          }
        }}
      />

      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[#111C15]">
              {info.index}. {info.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#435A4B]">{info.guidance}</p>
          </div>
          {uploadedPreviewUrl && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] shrink-0">
              <CheckCircle2 className="h-4 w-4" />
              <span>{scannerLabels.selectedPhoto}</span>
            </span>
          )}
        </div>

        <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2ECE4] bg-[#EFF5F0]">
          {!imgFailed ? (
            <img
              src={displayImage}
              alt={info.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EAF3EC] to-[#DCECE0] text-[#166534]">
              <Sprout className="h-8 w-8" />
              <span className="text-xs font-medium">{info.title}</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 py-2">
            <p className="text-xs font-medium text-white/95">{info.checklist}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-1" onClick={(e) => e.stopPropagation()}>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onSelectSlot(type);
              fileInputRef.current?.click();
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
          >
            <Upload className="h-4 w-4 shrink-0" />
            <span className="truncate">{scannerLabels.uploadDevice}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectSlot(type);
              onOpenCamera(type);
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#B9D4BF] bg-white px-3 py-2.5 text-sm font-semibold text-[#14532D] transition-colors hover:bg-[#EAF5ED] whitespace-nowrap"
          >
            <Camera className="h-4 w-4 shrink-0" />
            <span className="truncate">{scannerLabels.takeCamera}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectSlot(type);
            onLoadSample(type, sampleUrl);
          }}
          className="w-full min-h-[40px] rounded-lg text-center text-xs font-medium text-[#2F5E3F] underline-offset-4 transition-colors hover:bg-[#E7F3EA] hover:underline"
        >
          {scannerLabels.trySample}
        </button>
      </div>
    </div>
  );
};
