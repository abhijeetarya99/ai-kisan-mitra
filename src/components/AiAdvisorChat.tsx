import React, {useEffect, useRef, useState} from 'react';
import {AlertCircle, FileText, RotateCcw, Send, Sprout, X} from 'lucide-react';
import {ChatMessage, CropAnalysisReport, Language} from '../types/agriculture';
import {TranslationBundle} from '../data/translations';

interface AiAdvisorChatProps {
  language: Language;
  t: TranslationBundle['chatbot'];
  activeReport: CropAnalysisReport | null;
  onClearReportContext: () => void;
}

export const AiAdvisorChat: React.FC<AiAdvisorChatProps> = ({
  language,
  t,
  activeReport,
  onClearReportContext,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: t.welcomeMessage,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            role: 'model',
            text: t.welcomeMessage,
            timestamp: prev[0].timestamp,
          },
        ];
      }
      return prev;
    });
  }, [t.welcomeMessage]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setIsSending(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({role: m.role, text: m.text}));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: apiMessages,
          language,
          activeReportContext: activeReport,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || t.errorBanner);
      }

      const botMsg: ChatMessage = {
        id: `model_${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const errMessage = err instanceof Error ? err.message : t.errorBanner;
      setError(errMessage);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: t.welcomeMessage,
        timestamp: new Date().toISOString(),
      },
    ]);
    setError(null);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE7DE] bg-white">
      {/* Top Advisor Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EFE8] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECF6EE] text-[#15803D]">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#111C15]">{t.sectionTitle}</h3>
            <p className="text-xs text-[#4A6052]">{t.sectionSubtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleResetChat}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DCE7DE] px-3.5 py-2 text-xs font-semibold text-[#2E4637] transition-colors hover:bg-[#F2F7F3] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.clearChat}</span>
        </button>
      </div>

      {/* Attached Crop Report Context */}
      {activeReport && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6EFE8] bg-[#F4FAF5] px-5 py-2.5 text-xs text-[#166534]">
          <div className="flex items-center gap-2 font-medium">
            <FileText className="h-4 w-4 shrink-0" />
            <span>
              {t.attachedReportLabel} {activeReport.cropName} · {activeReport.imageTypeLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClearReportContext}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 py-1 font-semibold text-[#14532D] hover:bg-[#E2F2E6]"
          >
            <X className="h-3.5 w-3.5" />
            <span>{t.detachReport}</span>
          </button>
        </div>
      )}

      {/* Messages Feed */}
      <div
        ref={scrollContainerRef}
        className="h-[360px] space-y-4 overflow-y-auto bg-[#FAFCFA] p-5"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap sm:max-w-[75%] ${
                  isUser
                    ? 'bg-[#15803D] text-white'
                    : 'border border-[#DCE7DE] bg-white text-[#1A2B20]'
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-[#DCE7DE] bg-white px-4 py-3 text-sm text-[#4A6052]">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#DCE7DE] border-t-[#15803D]" />
              <span>{t.sendingLabel}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="border-t border-[#E6EFE8] bg-white px-5 pt-3 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {t.quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isSending}
              onClick={() => sendMessage(prompt)}
              className="min-h-[40px] shrink-0 rounded-xl border border-[#D8E5DB] bg-[#F6FAF7] px-3.5 py-2 text-left text-xs font-medium text-[#1F3A28] transition-colors hover:border-[#15803D] hover:bg-[#EAF5ED] disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Error Notice */}
      {error && (
        <div className="mx-5 mb-2 flex items-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-[#E6EFE8] bg-white p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.inputPlaceholder}
          disabled={isSending}
          className="min-h-[48px] flex-1 rounded-xl border border-[#D2E0D5] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#111C15] placeholder:text-[#6B8172] focus:border-[#15803D] focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-45 whitespace-nowrap shrink-0"
        >
          <Send className="h-4 w-4" />
          <span>{t.sendButton}</span>
        </button>
      </form>
    </div>
  );
};
