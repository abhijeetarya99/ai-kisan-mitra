import React, {useEffect, useState} from 'react';
import {
  BookOpen,
  Camera,
  ClipboardCheck,
  Globe,
  History,
  MessageSquare,
  PhoneCall,
  ScanSearch,
  Sprout,
  Trash2,
  X,
} from 'lucide-react';
import {AiAdvisorChat} from './components/AiAdvisorChat';
import {CameraModal} from './components/CameraModal';
import {CropReportView} from './components/CropReportView';
import {CropUploadCard} from './components/CropUploadCard';
import {OfflineFarmingTips} from './components/OfflineFarmingTips';
import {TRANSLATIONS} from './data/translations';
import {CropAnalysisReport, CropImageType, Language} from './types/agriculture';
import {
  ProcessedImagePayload,
  loadImageUrlAsPayload,
  processImageFile,
} from './utils/imageHelper';

const HERO_IMAGE = '/src/assets/images/hero_bihar_farmland_1796451552454.jpg';
const SAMPLE_IMAGES: Record<CropImageType, string> = {
  leaf: '/src/assets/images/sample_leaf_photo_1796451552871.jpg',
  plant: '/src/assets/images/sample_plant_photo_1796451553099.jpg',
  field: '/src/assets/images/sample_field_photo_1796451554388.jpg',
};

const STORAGE_HISTORY_KEY = 'ai_kisan_mitra_reports_v1';
const STORAGE_LANG_KEY = 'ai_kisan_mitra_lang_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const t = TRANSLATIONS[language];

  const [selectedType, setSelectedType] = useState<CropImageType>('leaf');
  const [uploadedImages, setUploadedImages] = useState<
    Partial<Record<CropImageType, ProcessedImagePayload>>
  >({});

  const [cropHint, setCropHint] = useState('');
  const [farmerNotes, setFarmerNotes] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [activeReport, setActiveReport] = useState<CropAnalysisReport | null>(null);
  const [chatReportContext, setChatReportContext] = useState<CropAnalysisReport | null>(null);

  const [cameraModalType, setCameraModalType] = useState<CropImageType | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const [savedReports, setSavedReports] = useState<CropAnalysisReport[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      return raw ? (JSON.parse(raw) as CropAnalysisReport[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(savedReports.slice(0, 8)));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedReports]);

  const activePhoto = uploadedImages[selectedType];

  const handleFileSelection = async (type: CropImageType, file: File) => {
    try {
      setAnalysisError(null);
      const payload = await processImageFile(file);
      setUploadedImages((prev) => ({...prev, [type]: payload}));
      setSelectedType(type);
    } catch (err: unknown) {
      setAnalysisError(
        err instanceof Error ? err.message : 'Unable to process selected image.',
      );
    }
  };

  const handleLoadSample = async (type: CropImageType, sampleUrl: string) => {
    try {
      setAnalysisError(null);
      const payload = await loadImageUrlAsPayload(sampleUrl);
      setUploadedImages((prev) => ({...prev, [type]: payload}));
      setSelectedType(type);
    } catch (err: unknown) {
      setAnalysisError(
        err instanceof Error ? err.message : 'Unable to load sample photo.',
      );
    }
  };

  const handleCameraCapture = (payload: ProcessedImagePayload) => {
    if (!cameraModalType) return;
    setAnalysisError(null);
    setUploadedImages((prev) => ({...prev, [cameraModalType]: payload}));
    setSelectedType(cameraModalType);
  };

  const handleClearCurrentPhoto = () => {
    setUploadedImages((prev) => {
      const next = {...prev};
      delete next[selectedType];
      return next;
    });
    setAnalysisError(null);
  };

  const handleAnalyze = async () => {
    if (!activePhoto || isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    const reportEl = document.getElementById('report');
    if (reportEl) {
      reportEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    try {
      const response = await fetch('/api/analyze-crop', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          imageBase64: activePhoto.base64,
          mimeType: activePhoto.mimeType,
          imageType: selectedType,
          language,
          cropHint: cropHint.trim(),
          notes: farmerNotes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Crop analysis failed.');
      }

      const fullReport: CropAnalysisReport = {
        ...data,
        previewImageUrl: activePhoto.dataUrl,
      };

      setActiveReport(fullReport);
      setChatReportContext(fullReport);
      setSavedReports((prev) => [fullReport, ...prev.slice(0, 7)]);
    } catch (err: unknown) {
      setAnalysisError(
        err instanceof Error ? err.message : 'Unable to complete crop photo analysis.',
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleDiscussInChat = (report: CropAnalysisReport) => {
    setChatReportContext(report);
    scrollToSection('advisor');
  };

  const handleOpenSavedReport = (report: CropAnalysisReport) => {
    setActiveReport(report);
    scrollToSection('report');
  };

  return (
    <div className="min-h-screen bg-[#F7FAF7] pb-20 text-[#111C15] md:pb-12">
      {/* Top Bar Contract: Zone 1 Brand — Zone 2 Nav Links — Zone 3 Single Language Action */}
      <header className="border-b border-[#DCE7DE] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#14532D] whitespace-nowrap shrink-0 sm:text-xl"
          >
            <Sprout className="h-5 w-5 text-[#15803D]" />
            <span>{t.brandName}</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#3A5142] md:flex"
          >
            <a
              href="#scanner"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[#15803D] hover:underline"
            >
              {t.nav.scanner}
            </a>
            <a
              href="#advisor"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[#15803D] hover:underline"
            >
              {t.nav.advisor}
            </a>
            <a
              href="#tips"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[#15803D] hover:underline"
            >
              {t.nav.tips}
            </a>
            <a
              href="#history"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[#15803D] hover:underline"
            >
              {t.nav.history}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#B9D4BF] bg-[#F4FAF5] px-4 py-2 text-sm font-semibold text-[#14532D] transition-colors hover:bg-[#E4F2E7] whitespace-nowrap shrink-0"
          >
            <Globe className="h-4 w-4 text-[#15803D]" />
            <span>{t.langButton}</span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl space-y-12 px-4 pt-6 sm:px-6 lg:space-y-16 lg:px-8 lg:pt-8">
        {/* Hero Split */}
        <section className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE7DE] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#15803D]">{t.hero.regionNote}</p>
              <h1
                className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[#111C15] sm:text-4xl"
                style={{textWrap: 'balance'}}
              >
                {t.hero.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5546]">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('scanner')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0"
                >
                  <Camera className="h-4 w-4" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('advisor')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#C6DBC9] bg-white px-5 py-3 text-sm font-semibold text-[#14532D] transition-colors hover:bg-[#F2F8F3] whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 border-t border-[#E8F0EA] pt-4 text-xs font-medium text-[#4A6052]">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{t.hero.helplineLabel}</span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-[#DCE7DE] bg-[#E8F2EA] lg:col-span-6">
            {!heroImageFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Green paddy and wheat farmland in rural Bihar at sunrise"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageFailed(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#DCFCE7] to-[#BBF7D0] p-6 text-[#14532D]">
                <Sprout className="h-12 w-12" />
                <span className="text-sm font-semibold">{t.brandName}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </section>

        {/* Section 01: Three Separate Upload Options */}
        <section id="scanner" className="space-y-6 scroll-mt-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#111C15]">
              {t.scanner.sectionTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#435A4B] sm:text-base">
              {t.scanner.sectionSubtitle}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {(['leaf', 'plant', 'field'] as CropImageType[]).map((type) => (
              <CropUploadCard
                key={type}
                type={type}
                sampleUrl={SAMPLE_IMAGES[type]}
                info={t.uploadTypes[type]}
                scannerLabels={t.scanner}
                isSelected={selectedType === type}
                uploadedPreviewUrl={uploadedImages[type]?.dataUrl}
                onSelectFile={handleFileSelection}
                onOpenCamera={(slot) => setCameraModalType(slot)}
                onLoadSample={handleLoadSample}
                onSelectSlot={(slot) => setSelectedType(slot)}
              />
            ))}
          </div>
        </section>

        {/* Staging & Report Split */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          {/* Selected Photo Staging & Form */}
          <div className="rounded-2xl border border-[#DCE7DE] bg-white p-5 sm:p-6 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#E6EFE8] pb-3.5">
              <div>
                <p className="text-xs font-medium text-[#4A6052]">
                  {t.uploadTypes[selectedType].index}. {t.uploadTypes[selectedType].title}
                </p>
                <h3 className="text-lg font-semibold text-[#111C15]">
                  {activePhoto ? t.scanner.selectedPhoto : t.scanner.emptyPreviewTitle}
                </h3>
              </div>

              {activePhoto && (
                <button
                  type="button"
                  onClick={handleClearCurrentPhoto}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FEF2F2] whitespace-nowrap shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{t.scanner.clearPhoto}</span>
                </button>
              )}
            </div>

            {activePhoto ? (
              <div className="space-y-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE7DE] bg-[#F2F7F3]">
                  <img
                    src={activePhoto.dataUrl}
                    alt={t.uploadTypes[selectedType].title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#0E1811]"
                  />
                </div>

                {/* Optional Crop Hint */}
                <div>
                  <label
                    htmlFor="crop-hint-input"
                    className="mb-1.5 block text-xs font-semibold text-[#2E4637]"
                  >
                    {t.scanner.cropHintLabel}
                  </label>
                  <input
                    id="crop-hint-input"
                    type="text"
                    value={cropHint}
                    onChange={(e) => setCropHint(e.target.value)}
                    placeholder={t.scanner.cropHintPlaceholder}
                    className="min-h-[44px] w-full rounded-xl border border-[#D4E1D7] bg-[#FAFDFB] px-3.5 py-2 text-sm text-[#111C15] placeholder:text-[#6B8172] focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {t.cropPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCropHint(preset)}
                        className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          cropHint === preset
                            ? 'border-[#15803D] bg-[#EAF5ED] text-[#14532D]'
                            : 'border-[#E0EAE2] bg-white text-[#435A4B] hover:border-[#9EC4A8]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="farmer-notes-input"
                    className="mb-1.5 block text-xs font-semibold text-[#2E4637]"
                  >
                    {t.scanner.notesLabel}
                  </label>
                  <textarea
                    id="farmer-notes-input"
                    rows={2}
                    value={farmerNotes}
                    onChange={(e) => setFarmerNotes(e.target.value)}
                    placeholder={t.scanner.notesPlaceholder}
                    className="w-full rounded-xl border border-[#D4E1D7] bg-[#FAFDFB] px-3.5 py-2.5 text-sm text-[#111C15] placeholder:text-[#6B8172] focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
                >
                  <ScanSearch className="h-5 w-5" />
                  <span>
                    {isAnalyzing ? t.scanner.analyzingButton : t.scanner.analyzeButton}
                  </span>
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#C7DACB] bg-[#F7FAF7] p-6 text-center">
                <ScanSearch className="mx-auto mb-3 h-9 w-9 text-[#15803D]" />
                <p className="text-sm leading-relaxed text-[#435A4B]">
                  {t.scanner.emptyPreviewDesc}
                </p>
              </div>
            )}
          </div>

          {/* Section 02: Crop Inspection Report */}
          <div id="report" className="scroll-mt-6 lg:col-span-7">
            <div className="mb-3">
              <h2 className="text-2xl font-bold tracking-tight text-[#111C15]">
                {t.report.sectionTitle}
              </h2>
            </div>

            <CropReportView
              report={activeReport}
              isLoading={isAnalyzing}
              error={analysisError}
              language={language}
              t={t.report}
              scannerT={t.scanner}
              onRetry={handleAnalyze}
              onDiscussInChat={handleDiscussInChat}
              onNewScan={() => scrollToSection('scanner')}
            />
          </div>
        </section>

        {/* Section 03: AI Farming Chatbot */}
        <section id="advisor" className="scroll-mt-6 space-y-4">
          <AiAdvisorChat
            language={language}
            t={t.chatbot}
            activeReport={chatReportContext}
            onClearReportContext={() => setChatReportContext(null)}
          />
        </section>

        {/* Section 04: Offline Bihar Farming Tips */}
        <section id="tips" className="scroll-mt-6 space-y-5">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#111C15]">
              {t.tips.sectionTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#435A4B] sm:text-base">
              {t.tips.sectionSubtitle}
            </p>
          </div>

          <OfflineFarmingTips language={language} t={t.tips} />
        </section>

        {/* Section 05: Saved Local Scan History */}
        <section id="history" className="scroll-mt-6 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#111C15]">
                {t.history.sectionTitle}
              </h2>
              <p className="mt-1 text-sm text-[#435A4B]">{t.history.sectionSubtitle}</p>
            </div>
            {savedReports.length > 0 && (
              <button
                type="button"
                onClick={() => setSavedReports([])}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCE7DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FEF2F2] whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.history.clearHistory}</span>
              </button>
            )}
          </div>

          {savedReports.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE7DE] bg-white p-6 text-center">
              <History className="mx-auto mb-2 h-7 w-7 text-[#5E7666]" />
              <p className="text-sm font-semibold text-[#111C15]">{t.history.emptyTitle}</p>
              <p className="mt-1 text-xs text-[#4A6052]">{t.history.emptyDesc}</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {savedReports.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenSavedReport(item)}
                  className="flex flex-col justify-between rounded-2xl border border-[#DCE7DE] bg-white p-4 text-left transition-colors hover:border-[#15803D]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A6052]">
                      <span className="truncate">{item.imageTypeLabel}</span>
                      <span className="font-mono-tabular shrink-0">
                        {new Date(item.createdAt).toLocaleDateString(
                          language === 'hi' ? 'hi-IN' : 'en-IN',
                        )}
                      </span>
                    </div>
                    <h3 className="mt-2 truncate text-base font-semibold text-[#111C15]">
                      {item.cropName}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#435A4B]">
                      {item.possibleIssues[0]?.name || item.uncertaintyNote}
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[#15803D]">
                    {t.history.viewReport} →
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mx-auto mt-12 max-w-7xl border-t border-[#DCE7DE] px-4 py-8 text-xs leading-relaxed text-[#4A6052] sm:px-6 lg:px-8">
        <p>{t.footer.disclaimer}</p>
        <p className="mt-2 font-semibold text-[#166534]">{t.footer.helpline}</p>
      </footer>

      {/* Mobile Bottom Navigation Bar (compact h-16, < 15% mobile viewport) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE7DE] bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          <button
            type="button"
            onClick={() => scrollToSection('scanner')}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#14532D]"
          >
            <Camera className="h-5 w-5" />
            <span className="text-[11px] font-medium">{t.nav.scanner}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('report')}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#3A5142]"
          >
            <ClipboardCheck className="h-5 w-5" />
            <span className="text-[11px] font-medium">
              {language === 'hi' ? 'रिपोर्ट' : 'Report'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('advisor')}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#3A5142]"
          >
            <MessageSquare className="h-5 w-5" />
            <span className="text-[11px] font-medium">{t.nav.advisor}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('tips')}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#3A5142]"
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-[11px] font-medium">{t.nav.tips}</span>
          </button>
        </div>
      </nav>

      {/* Live Camera Capture Modal */}
      <CameraModal
        isOpen={cameraModalType !== null}
        onClose={() => setCameraModalType(null)}
        onCapture={handleCameraCapture}
        t={t.scanner}
      />
    </div>
  );
}
