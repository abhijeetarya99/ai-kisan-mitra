import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import {CropAnalysisReport, Language} from '../types/agriculture';
import {TranslationBundle} from '../data/translations';

interface CropReportViewProps {
  report: CropAnalysisReport | null;
  isLoading: boolean;
  error: string | null;
  language: Language;
  t: TranslationBundle['report'];
  scannerT: TranslationBundle['scanner'];
  onRetry: () => void;
  onDiscussInChat: (report: CropAnalysisReport) => void;
  onNewScan: () => void;
}

export const CropReportView: React.FC<CropReportViewProps> = ({
  report,
  isLoading,
  error,
  language,
  t,
  scannerT,
  onRetry,
  onDiscussInChat,
  onNewScan,
}) => {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[#DCE7DE] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#DCE7DE] border-t-[#15803D]" />
          <div>
            <h3 className="text-base font-semibold text-[#111C15]">
              {scannerT.analyzingButton}
            </h3>
            <p className="mt-0.5 text-sm text-[#4A6052]">{scannerT.analyzingSubtext}</p>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          <div className="h-5 w-1/2 animate-pulse rounded bg-[#EAF2EC]" />
          <div className="h-16 w-full animate-pulse rounded-xl bg-[#F2F7F3]" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-[#F2F7F3]" />
          <div className="h-20 w-full animate-pulse rounded-xl bg-[#F2F7F3]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#B91C1C]" />
          <div className="flex-1">
            <h3 className="text-base font-semibold text-[#7F1D1D]">{scannerT.errorTitle}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#991B1B]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{scannerT.retryButton}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#DCE7DE] bg-white p-8 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECF6EE] text-[#15803D]">
          <ClipboardList className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-semibold text-[#111C15]">{t.emptyTitle}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4A6052]">{t.emptyDesc}</p>
      </div>
    );
  }

  const isLowConfidence =
    report.confidenceLevel === 'low' || report.confidenceLevel === 'insufficient';

  const formattedDate = new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(report.createdAt));

  return (
    <article className="space-y-6 rounded-2xl border border-[#DCE7DE] bg-white p-5 sm:p-7">
      {/* Header Summary */}
      <div className="flex flex-col gap-4 border-b border-[#E6EFE8] pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4A6052]">
            <span>{t.imageTypeLabel}: {report.imageTypeLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{formattedDate}</span>
          </div>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#111C15]">
            {report.cropName}
          </h3>
          <div
            className={`mt-2.5 inline-flex items-center gap-2 text-sm font-semibold ${
              isLowConfidence ? 'text-[#B45309]' : 'text-[#15803D]'
            }`}
          >
            {isLowConfidence ? (
              <HelpCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>
              {t.evidenceLabel}: {t.confidenceMap[report.confidenceLevel]}
            </span>
          </div>
        </div>

        {report.previewImageUrl && (
          <img
            src={report.previewImageUrl}
            alt={report.cropName}
            referrerPolicy="no-referrer"
            className="h-24 w-32 shrink-0 rounded-xl border border-[#DCE7DE] object-cover"
          />
        )}
      </div>

      {/* Uncertainty Notice */}
      <div
        className={`rounded-xl border p-4 ${
          isLowConfidence
            ? 'border-[#FCD34D] bg-[#FFFBEB] text-[#78350F]'
            : 'border-[#DCE7DE] bg-[#F6FAF7] text-[#283E30]'
        }`}
      >
        <div className="flex items-start gap-3">
          <HelpCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold">{t.uncertaintyHeading}</h4>
            <p className="mt-1 text-sm leading-relaxed">{report.uncertaintyNote}</p>
          </div>
        </div>
      </div>

      {/* Health Observations */}
      <section>
        <h4 className="mb-2.5 flex items-center gap-2 text-base font-semibold text-[#111C15]">
          <Sprout className="h-4 w-4 text-[#15803D]" />
          <span>{t.healthObservationsHeading}</span>
        </h4>
        <ul className="space-y-2 text-sm leading-relaxed text-[#2D4235]">
          {report.healthObservations.map((obs, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
              <span>{obs}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-[#E8F0EA]" />

      {/* Possible Issues & Causes */}
      <section>
        <h4 className="mb-3 text-base font-semibold text-[#111C15]">
          {t.possibleIssuesHeading}
        </h4>
        <div className="space-y-4">
          {report.possibleIssues.map((issue, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E2ECE4] bg-[#FAFDFB] p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h5 className="text-base font-semibold text-[#111C15]">{issue.name}</h5>
                <span className="text-xs font-semibold text-[#166534]">
                  {t.categoryLabels[issue.category] ?? issue.category}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#395042]">
                {issue.likelihoodNote}
              </p>
              {issue.possibleCauses.length > 0 && (
                <div className="mt-3 border-t border-[#E8F0EA] pt-2.5">
                  <p className="text-xs font-semibold text-[#4A6052]">
                    {t.possibleCausesLabel}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm text-[#2D4235]">
                    {issue.possibleCauses.map((cause, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span aria-hidden="true">·</span>
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Visible Symptoms */}
      <section>
        <h4 className="mb-2.5 text-base font-semibold text-[#111C15]">
          {t.symptomsHeading}
        </h4>
        <ul className="space-y-2 text-sm leading-relaxed text-[#2D4235]">
          {report.symptoms.map((symptom, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A6052]" />
              <span>{symptom}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-[#E8F0EA]" />

      {/* Recommended Next Steps */}
      <section>
        <h4 className="mb-3 text-base font-semibold text-[#111C15]">
          {t.nextStepsHeading}
        </h4>
        <ol className="space-y-2.5 text-sm leading-relaxed text-[#1F3326]">
          {report.recommendedNextSteps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E7F4EB] text-xs font-semibold text-[#15803D]">
                {idx + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Expert Consultation Warning */}
      <section className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-[#78350F]">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
          <div>
            <h4 className="text-sm font-bold">{t.expertWarningHeading}</h4>
            <p className="mt-1 text-sm leading-relaxed">
              {report.expertConsultationWarning}
            </p>
          </div>
        </div>
      </section>

      {/* Follow-up Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => onDiscussInChat(report)}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
        >
          <MessageSquare className="h-4 w-4 shrink-0" />
          <span>{t.askAdvisorButton}</span>
        </button>

        <button
          type="button"
          onClick={onNewScan}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE7DE] bg-white px-5 py-3 text-sm font-semibold text-[#1F3326] transition-colors hover:bg-[#F1F6F2] whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>{t.newScanButton}</span>
        </button>
      </div>
    </article>
  );
};
