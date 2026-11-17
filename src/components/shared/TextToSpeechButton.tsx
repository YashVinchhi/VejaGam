import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useTranslation } from "react-i18next";

interface TextToSpeechButtonProps {
  text: string;
  lang?: "gu" | "en";
  className?: string;
  size?: "sm" | "md";
}

/**
 * <TextToSpeechButton>: Accessible browser SpeechSynthesis voice player.
 * Tries to find Gujarati / Hindi voice, or falls back gracefully.
 */
export const TextToSpeechButton: React.FC<TextToSpeechButtonProps> = ({
  text,
  lang = "gu",
  className = "",
  size = "md",
}) => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setIsSupported(true);
    }
  }, []);

  const handleToggleSpeak = () => {
    if (!isSupported) return;

    const synth = window.speechSynthesis;

    if (isPlaying) {
      synth.cancel();
      setIsPlaying(false);
      return;
    }

    synth.cancel(); // Stop any pending utterances
    const cleanText = text.replace(/<[^>]*>?/gm, "").trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Look for matching voices
    const voices = synth.getVoices();
    const targetLang = lang === "gu" ? "gu" : "en";
    const voice =
      voices.find((v) => v.lang.startsWith(targetLang)) ||
      voices.find((v) => v.lang.startsWith("hi")) ||
      voices[0];

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    utterance.rate = 0.95;

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    synth.speak(utterance);
    setIsPlaying(true);
  };

  if (!isSupported) return null;

  return (
    <button
      type="button"
      onClick={handleToggleSpeak}
      className={`inline-flex items-center gap-1.5 rounded-full font-bold transition border select-none ${
        isPlaying
          ? "bg-rose-50 text-rose-700 border-rose-300"
          : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
      } ${
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-xs"
      } ${className}`}
      aria-label={isPlaying ? t("micro.stopListening") : t("micro.listen")}
      title={isPlaying ? t("micro.stopListening") : t("micro.listen")}
    >
      {isPlaying ? (
        <>
          <VolumeX size={14} className="text-rose-600 animate-pulse" aria-hidden="true" />
          <span>{t("micro.stopListening")}</span>
        </>
      ) : (
        <>
          <Volume2 size={14} className="text-saffron-700" aria-hidden="true" />
          <span>{t("micro.listen")}</span>
        </>
      )}
    </button>
  );
};
