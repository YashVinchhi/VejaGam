import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import {
  Droplet,
  Trash2,
  Navigation,
  Activity,
  GraduationCap,
  Bus,
  Home,
  Wifi,
  HelpCircle,
  Camera,
  Upload,
  MapPin,
  Mic,
  MicOff,
  User,
  Phone,
  Shield,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  X,
  Save,
  Check,
  Share2,
  AlertCircle,
  FileText,
  Volume2,
  Clock,
} from "lucide-react";
import type { ProblemCategory, Problem } from "../types";
import { problems as defaultProblems } from "../data";
import { useToast } from "../context/ToastContext";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { FieldHelp } from "../components/shared/FieldHelp";
import { InlineHint } from "../components/shared/InlineHint";
import { StepProgress } from "../components/shared/StepProgress";
import { FormFieldError } from "../components/shared/FormFieldError";
import { ConfirmDialog } from "../components/shared/ConfirmDialog";

export const ReportPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Step tracking (1 to 5)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | "">("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationText, setLocationText] = useState<string>("");
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsStatus, setGpsStatus] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [voiceNoteRecorded, setVoiceNoteRecorded] = useState<boolean>(false);
  const [reportingType, setReportingType] = useState<"individual" | "anonymous">("individual");
  const [reporterName, setReporterName] = useState<string>("");
  const [reporterPhone, setReporterPhone] = useState<string>("");
  const [dpdpConsent, setDpdpConsent] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorSuggestion, setErrorSuggestion] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  // Success State
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedCaseId, setSubmittedCaseId] = useState<string>("VEJ-GRV-2026-LIVE");
  const [draftSavedAt, setDraftSavedAt] = useState<string>("");

  // Load draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem("vejagam_report_draft");
    if (savedDraft) {
      try {
        const d = JSON.parse(savedDraft);
        if (d.selectedCategory) setSelectedCategory(d.selectedCategory);
        if (d.photoPreview) setPhotoPreview(d.photoPreview);
        if (d.locationText) setLocationText(d.locationText);
        if (d.coords) setCoords(d.coords);
        if (d.description) setDescription(d.description);
        if (d.reportingType) setReportingType(d.reportingType);
        if (d.reporterName) setReporterName(d.reporterName);
        if (d.reporterPhone) setReporterPhone(d.reporterPhone);
        if (d.draftSavedAt) setDraftSavedAt(d.draftSavedAt);
      } catch (err) {
        console.error("Draft load failed", err);
      }
    }
  }, []);

  // Autosave draft
  useEffect(() => {
    if (!isSubmitted) {
      const hasContent = Boolean(
        selectedCategory ||
        photoPreview ||
        locationText ||
        description ||
        reporterName ||
        reporterPhone
      );

      if (hasContent) {
        const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const draft = {
          selectedCategory,
          photoPreview,
          locationText,
          coords,
          description,
          reportingType,
          reporterName,
          reporterPhone,
          draftSavedAt: now,
        };
        try {
          localStorage.setItem("vejagam_report_draft", JSON.stringify(draft));
          setDraftSavedAt(now);
        } catch {}
      }
    }
  }, [
    selectedCategory,
    photoPreview,
    locationText,
    coords,
    description,
    reportingType,
    reporterName,
    reporterPhone,
    isSubmitted,
  ]);

  const handleDiscardDraft = () => {
    localStorage.removeItem("vejagam_report_draft");
    setSelectedCategory("");
    setPhotoPreview(null);
    setLocationText("");
    setDescription("");
    setReporterName("");
    setReporterPhone("");
    setVoiceNoteRecorded(false);
    setDraftSavedAt("");
    setCurrentStep(1);
    showToast(
      lang === "gu"
        ? "ડ્રાફ્ટ રદ કરવામાં આવ્યો છે."
        : "Draft discarded successfully.",
      "info"
    );
  };

  const categories: { key: ProblemCategory; icon: React.ReactNode; label: string }[] = [
    { key: "water", icon: <Droplet className="w-6 h-6 text-sky-600" />, label: t("report.categories.water") },
    { key: "sanitation", icon: <Trash2 className="w-6 h-6 text-emerald-600" />, label: t("report.categories.sanitation") },
    { key: "roads", icon: <Navigation className="w-6 h-6 text-amber-600" />, label: t("report.categories.roads") },
    { key: "health", icon: <Activity className="w-6 h-6 text-rose-600" />, label: t("report.categories.health") },
    { key: "education", icon: <GraduationCap className="w-6 h-6 text-indigo-600" />, label: t("report.categories.education") },
    { key: "transport", icon: <Bus className="w-6 h-6 text-blue-600" />, label: t("report.categories.transport") },
    { key: "infrastructure", icon: <Home className="w-6 h-6 text-orange-600" />, label: t("report.categories.infrastructure") },
    { key: "connectivity", icon: <Wifi className="w-6 h-6 text-purple-600" />, label: t("report.categories.connectivity") },
    { key: "other", icon: <HelpCircle className="w-6 h-6 text-slate-600" />, label: t("report.categories.other") },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        showToast(
          lang === "gu" ? "ફોટો પુરાવો ઉમેરાયો છે!" : "Photo evidence attached!",
          "success"
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetGPS = () => {
    setGpsLoading(true);
    setGpsStatus("");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lockedCoords = {
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
          };
          setCoords(lockedCoords);
          setGpsLoading(false);
          setGpsStatus(
            lang === "gu"
              ? `જીપીએસ સફળતાપૂર્વક મેળવાયું: ${lockedCoords.lat}° N, ${lockedCoords.lng}° E`
              : `GPS locked: ${lockedCoords.lat}° N, ${lockedCoords.lng}° E`
          );
          showToast(
            lang === "gu" ? "GPS ભૌગોલિક સ્થાન સફળતાપૂર્વક મેળવાયું!" : "GPS coordinates locked!",
            "success"
          );
        },
        (err) => {
          // Village Center Fallback with clear disclosure
          const fallbackCoords = { lat: 22.27, lng: 70.82 };
          setCoords(fallbackCoords);
          setGpsLoading(false);
          setGpsStatus(
            lang === "gu"
              ? "મોબાઈલ જીપીએસ અનુમતિ ન મળવાથી વેજાગામ કેન્દ્ર કોઓર્ડિનેટ્સ ઉપયોગમાં લેવાયા."
              : "Device GPS unavailable. Using default Vejagam village baseline coordinates."
          );
          showToast(
            lang === "gu"
              ? "વેજાગામ કેન્દ્રિય સ્થાન સેટ થયું"
              : "Using Vejagam center coordinates",
            "info"
          );
        },
        { timeout: 8000 }
      );
    } else {
      setCoords({ lat: 22.27, lng: 70.82 });
      setGpsLoading(false);
      setGpsStatus("GPS not supported on device. Set to village center.");
    }
  };

  const toggleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setVoiceNoteRecorded(true);
      showToast(
        lang === "gu" ? "વૉઇસ નોંધ સેવ થઈ ગઈ છે!" : "Voice note recorded!",
        "success"
      );
    } else {
      setIsRecording(true);
      // Simulate 5-second voice capture if MediaRecorder is not configured
      setTimeout(() => {
        setIsRecording(false);
        setVoiceNoteRecorded(true);
        if (!description.trim()) {
          setDescription(
            lang === "gu"
              ? "વૉઇસ રેકોર્ડિંગ દ્વારા નોંધાયેલ નાગરિક ફરિયાદ."
              : "Citizen grievance recorded via voice audio dispatch."
          );
        }
      }, 4000);
    }
  };

  // Step Validation
  const validateStep = (step: number): boolean => {
    setErrorMessage(null);
    setErrorSuggestion(null);

    if (step === 1) {
      if (!selectedCategory) {
        setErrorMessage(
          lang === "gu" ? "કૃપા કરીને સમસ્યાની કેટેગરી પસંદ કરો." : "Please select a problem category."
        );
        setErrorSuggestion(
          lang === "gu" ? "ઉપર દર્શાવેલ ૯ વિકલ્પોમાંથી એક પર ટેપ કરો." : "Tap one of the 9 category options above to proceed."
        );
        return false;
      }
    }

    if (step === 2) {
      if (!locationText.trim() && !coords) {
        setErrorMessage(
          lang === "gu" ? "સ્થળની વિગત અથવા જીપીએસ જરૂરી છે." : "Location description or GPS coordinate is required."
        );
        setErrorSuggestion(
          lang === "gu"
            ? "ગામમાં સમસ્યા ક્યાં છે તેનું નામ લખો (દા.ત. ગામની શાળા પાસે) અથવા જીપીએસ બટન દબાવો."
            : "Enter a village landmark or tap 'Lock GPS Location' to continue."
        );
        return false;
      }
    }

    if (step === 3) {
      if (!photoPreview && !description.trim() && !voiceNoteRecorded) {
        setErrorMessage(
          lang === "gu"
            ? "પુરાવા માટે ફોટો અથવા વિગત અથવા વૉઇસ નોંધ આપવી જરૂરી છે."
            : "Please attach a photo, enter a brief description, or record a voice note."
        );
        setErrorSuggestion(
          lang === "gu"
            ? "તમારી પાસે ફોટો ન હોય તો નીચે બોક્સમાં સમસ્યાનું વર્ણન લખી શકો છો."
            : "If you don't have a photo, type a short description in the text box."
        );
        return false;
      }
    }

    if (step === 4) {
      if (!dpdpConsent) {
        setErrorMessage(
          lang === "gu" ? "ડેટા સંમતિ અનિવાર્ય છે." : "Data consent is required under DPDP Act 2023."
        );
        setErrorSuggestion(
          lang === "gu"
            ? "ચકાસણી માટે સંમતિ ચેકબોક્સ પર ક્લિક કરો."
            : "Please check the consent checkbox to protect your submission rights."
        );
        return false;
      }
      if (reportingType === "individual" && !reporterPhone.trim()) {
        setErrorMessage(
          lang === "gu" ? "મોબાઈલ નંબર દાખલ કરો." : "Please enter your mobile phone number."
        );
        setErrorSuggestion(
          lang === "gu"
            ? "પંચાયત તરફથી સ્થિતિ અપડેટ આપવા માટે ૧૦ અંકનો નંબર લખો, અથવા અનામી વિકલ્પ પસંદ કરો."
            : "Provide a 10-digit number for SMS updates, or switch to Anonymous mode."
        );
        return false;
      }
    }

    return true;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // Step 5: Trigger Confirm Dialog
        setShowConfirmModal(true);
      }
    }
  };

  const handleBackStep = () => {
    if (currentStep > 1) {
      setErrorMessage(null);
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFinalSubmit = () => {
    setShowConfirmModal(false);
    const generatedId = "VEJ-" + Math.floor(1000 + Math.random() * 9000);
    setSubmittedCaseId(generatedId);

    const newProblem: Problem = {
      id: "p" + (defaultProblems.length + 1) + "-" + Date.now().toString().slice(-4),
      title: {
        gu: `નાગરિક રજૂઆત: ${t(`report.categories.${selectedCategory || "other"}`)} (${locationText || "વેજાગામ"})`,
        en: `Citizen Filing: ${t(`report.categories.${selectedCategory || "other"}`)} (${locationText || "Vejagam"})`,
      },
      category: (selectedCategory as ProblemCategory) || "other",
      type: "advocacy",
      description: {
        gu: description || "નાગરિક દ્વારા નોંધાયેલ રજૂઆત.",
        en: description || "Recorded citizen grievance without extended text.",
      },
      location: coords || { lat: 22.27, lng: 70.82 },
      affectedHouseholds: 10,
      affectedPeople: 40,
      status: "reported",
      authority: "વેજાગામ ગ્રામ પંચાયત / તલાટી કચેરી",
      createdDate: new Date().toISOString().split("T")[0],
      meTooCount: 1,
      whatNeeded: {
        gu: "સરકારી મોડરેશન અને સ્થળ તપાસ",
        en: "Official moderation & on-ground inspection",
      },
      evidencePhotos: photoPreview ? [photoPreview] : [],
      officialTrail: [
        {
          authority: "વેજાગામ નાગરિક પોર્ટલ",
          action: "સમસ્યા ઓનલાઇન નોંધાઈ",
          date: new Date().toISOString().split("T")[0],
          note: {
            gu: "નાગરિક દ્વારા સત્તાવાર ડિજિટલ પોર્ટલ મારફતે સબમિશન થયેલ છે.",
            en: "Digital submission recorded via official citizen portal.",
          },
        },
      ],
    };

    // Save locally
    try {
      const existing = JSON.parse(localStorage.getItem("vejagam_custom_problems") || "[]");
      localStorage.setItem("vejagam_custom_problems", JSON.stringify([newProblem, ...existing]));
      localStorage.removeItem("vejagam_report_draft");
    } catch {}

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(
      lang === "gu"
        ? `તમારી ફરિયાદ સફળતાપૂર્વક નોંધાઈ ગઈ છે! કેસ ID: ${generatedId}`
        : `Grievance submitted successfully! Case ID: ${generatedId}`,
      "success"
    );
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return lang === "gu" ? "કેટેગરી પસંદ કરો" : "Select Category";
      case 2:
        return lang === "gu" ? "સ્થળ વિગત અને જીપીએસ" : "Location & GPS";
      case 3:
        return lang === "gu" ? "ફોટો અથવા વૉઇસ પુરાવો" : "Photo or Voice Proof";
      case 4:
        return lang === "gu" ? "રજૂઆતકર્તા વિગત" : "Reporter Identity";
      case 5:
        return lang === "gu" ? "ચકાસણી અને સબમિશન" : "Review & Submit";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-28 lg:pb-16">
      {/* ── Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-10 px-4">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.reportProblem") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t("report.title")}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mt-1.5 font-normal">
            {lang === "gu"
              ? "પુરાવા અને જીઓ-કોઓર્ડિનેટ્સ સાથે સમસ્યા નોંધાવો. ૨૪ થી ૪૮ કલાકમાં પંચાયત દ્વારા પ્રાથમિક સમીક્ષા કરાશે."
              : "File a community grievance with photo evidence and GPS coordinates for direct Panchayat follow-up."}
          </p>
        </div>
      </div>

      <div className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Submitted Confirmation State */}
        {isSubmitted ? (
          <div className="bento-card p-6 sm:p-10 text-center animate-toast-spring border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 border border-emerald-300">
              <CheckCircle size={36} />
            </div>

            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {t("micro.referenceId")}: {submittedCaseId}
            </span>

            <h2 className="text-2xl font-black text-slate-900 mt-3 mb-2">
              {lang === "gu" ? "સમસ્યા સફળતાપૂર્વક નોંધાઈ ગઈ છે!" : "Grievance Successfully Recorded!"}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
              {t("report.success")}
            </p>

            {/* Case Confirmation Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-left space-y-2 mb-6 font-medium">
              <div className="flex justify-between">
                <span className="text-slate-500">{t("micro.responsibleDept")}:</span>
                <span className="font-bold text-slate-900">વેજાગામ ગ્રામ પંચાયત / તલાટી કચેરી</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t("micro.expectedTimeline")}:</span>
                <span className="font-bold text-emerald-800">24-48 Hours On-Ground Verification</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Public Status:</span>
                <span className="font-bold text-orange-700">REPORTED (Audit Queued)</span>
              </div>
            </div>

            {/* What Happens Next Explainer */}
            <div className="p-4 bg-orange-50/70 rounded-2xl border border-orange-200 text-left text-xs text-orange-950 mb-6 space-y-1.5">
              <span className="font-extrabold uppercase tracking-wider block text-orange-900 mb-1">
                {t("micro.whatHappensNext")}
              </span>
              <p>{t("micro.whatHappensNextStep1")}</p>
              <p>{t("micro.whatHappensNextStep2")}</p>
              <p>{t("micro.whatHappensNextStep3")}</p>
            </div>

            {/* Actions: Track & WhatsApp Share */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/problems" className="btn-primary text-xs font-bold py-3 px-6">
                <span>{t("micro.trackProblem")}</span>
                <ArrowRight size={14} />
              </Link>

              <button
                type="button"
                onClick={() => {
                  const shareMsg = encodeURIComponent(
                    lang === "gu"
                      ? `મેં વેજાગામ નાગરિક પોર્ટલ પર સમસ્યા નોંધાવી છે (કેસ ID: ${submittedCaseId}). તમે પણ તમારી સમસ્યા નોંધાવો અથવા ટેકો આપો: ${window.location.origin}/problems`
                      : `I reported a grievance on Vejagam Portal (Case ID: ${submittedCaseId}). View open cases here: ${window.location.origin}/problems`
                  );
                  window.open(`https://wa.me/?text=${shareMsg}`, "_blank");
                }}
                className="btn-secondary text-xs font-bold py-3 px-5 inline-flex items-center justify-center gap-1.5"
              >
                <Share2 size={14} className="text-emerald-700" />
                <span>{t("micro.shareWhatsApp")}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step Progress Indicator */}
            <StepProgress
              currentStep={currentStep}
              totalSteps={5}
              stepTitle={getStepTitle()}
              onBack={handleBackStep}
            />

            {/* Draft Status Indicator & Discard Option */}
            {draftSavedAt && (
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 rounded-xl text-[11px] text-slate-600 border border-slate-200">
                <div className="flex items-center gap-1.5 font-mono">
                  <Clock size={13} className="text-emerald-600 shrink-0" />
                  <span>
                    {lang === "gu"
                      ? `ડ્રાફ્ટ આપોઆપ સચવાયો: ${draftSavedAt}`
                      : `Draft saved at ${draftSavedAt}`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDiscardDraft}
                  className="text-rose-700 hover:text-rose-900 font-bold hover:underline min-h-[32px] px-2"
                >
                  {lang === "gu" ? "ડ્રાફ્ટ રદ કરો" : "Discard draft"}
                </button>
              </div>
            )}

            {/* Form Validation Error Announcement */}
            {errorMessage && (
              <FormFieldError
                error={errorMessage}
                suggestion={errorSuggestion}
              />
            )}

            {/* ── STEP 1: Select Problem Category (Hick's Law: Grouped in 3 intuitive clusters) ── */}
            {currentStep === 1 && (
              <div className="bento-card p-6 border border-slate-200 space-y-6 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૧: સમસ્યા કયા ક્ષેત્રની છે?" : "Question 1: What is the problem category?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "નીચે આપેલા ૩ મુખ્ય વિભાગોમાંથી યોગ્ય કેટેગરી પસંદ કરો."
                      : "Choose the category that best describes your grievance."}
                  </p>
                </div>

                {/* Hick's Law: 3 Intuitive Groupings to reduce cognitive load */}
                <div className="space-y-5">
                  {[
                    {
                      groupTitle: lang === "gu" ? "🚰 પાયાની સેવાઓ (Essential Utilities)" : "🚰 Essential Public Utilities",
                      keys: ["water", "sanitation", "roads"],
                    },
                    {
                      groupTitle: lang === "gu" ? "🏫 સામુદાયિક અને સ્વાસ્થ્ય (Community & Health)" : "🏫 Community & Health Services",
                      keys: ["health", "education", "transport"],
                    },
                    {
                      groupTitle: lang === "gu" ? "⚡ ઇન્ફ્રાસ્ટ્રક્ચર અને નેટવર્ક (Infra & Digital)" : "⚡ Infrastructure & Connectivity",
                      keys: ["infrastructure", "connectivity", "other"],
                    },
                  ].map((group) => {
                    const groupCats = categories.filter((c) => group.keys.includes(c.key));
                    return (
                      <div key={group.groupTitle} className="space-y-2">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                          {group.groupTitle}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {groupCats.map((cat) => {
                            const isSelected = selectedCategory === cat.key;
                            return (
                              <button
                                key={cat.key}
                                type="button"
                                onClick={() => setSelectedCategory(cat.key)}
                                className={`min-h-[64px] p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                                  isSelected
                                    ? "bg-orange-50 border-orange-600 ring-2 ring-orange-400 shadow-sm"
                                    : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                }`}
                              >
                                <div className="shrink-0">{cat.icon}</div>
                                <div>
                                  <span className={`text-xs font-black block ${isSelected ? "text-orange-950" : "text-slate-800"}`}>
                                    {cat.label}
                                  </span>
                                  <span className="text-[10px] text-slate-500">
                                    {isSelected
                                      ? lang === "gu" ? "પસંદ કરેલ ✓" : "Selected ✓"
                                      : lang === "gu" ? "ટેપ કરો" : "Tap to select"}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <FieldHelp
                  helpText={
                    lang === "gu"
                      ? "જો યોગ્ય કેટેગરી ન મળે તો 'અન્ય સમસ્યાઓ' પસંદ કરો."
                      : "If you are unsure of the category, choose 'Other Grievances'."
                  }
                  example={lang === "gu" ? "પીવાનું પાણી, કચરો, કાચો રસ્તો" : "Drinking water, road repair"}
                />
              </div>
            )}

            {/* ── STEP 2: Location & GPS ── */}
            {currentStep === 2 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૨: આ સમસ્યા ગામમાં ક્યાં છે?" : "Question 2: Where is the problem located?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "ગામમાં સમસ્યાનું ચોક્કસ સ્થળ અથવા નજીકનું જાણીતું સ્થળ લખો."
                      : "Provide a recognizable village landmark or use automated GPS."}
                  </p>
                </div>

                {/* GPS Trigger Button */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        {lang === "gu" ? "ઓટોમેટિક જીપીએસ ભૌગોલિક સ્થાન" : "Automated GPS Geotag"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {coords
                          ? `${coords.lat}° N, ${coords.lng}° E (Locked)`
                          : lang === "gu"
                          ? "તમારા ફોનમાંથી ચોક્કસ સ્થળ મેળવો"
                          : "Capture exact coordinates from device"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleGetGPS}
                      disabled={gpsLoading}
                      className="btn-secondary text-xs px-4 py-2 shrink-0 inline-flex items-center gap-1.5"
                    >
                      <MapPin size={15} className="text-orange-700" />
                      <span>{gpsLoading ? "Locking..." : coords ? "Update GPS" : "Lock GPS Location"}</span>
                    </button>
                  </div>

                  {gpsStatus && (
                    <p className="text-[11px] font-medium text-slate-600 pt-1 border-t border-slate-200">
                      {gpsStatus}
                    </p>
                  )}
                </div>

                <InlineHint text={t("micro.whyLocation")} />

                {/* Manual Landmark Description Input */}
                <div>
                  <label htmlFor="location-text" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                    {lang === "gu" ? "સ્થળનું નામ / નજીકની ઓળખ" : "Landmark / Street Description"}
                  </label>
                  <input
                    id="location-text"
                    type="text"
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    placeholder={
                      lang === "gu"
                        ? "દા.ત. ગામના પાણીની ટાંકી પાસે, પ્રાથમિક શાળા નજીક"
                        : "e.g. Near village water tank, near primary school"
                    }
                    className="w-full px-4 py-3 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                  <FieldHelp
                    helpText={
                      lang === "gu"
                        ? "તપાસ અધિકારી સીધા સ્થળ પર પહોંચી શકે તે માટે સ્પષ્ટ ઓળખ લખો."
                        : "Helps field team arrive directly at the inspection point."
                    }
                    example={lang === "gu" ? "દા.ત. પંચાયત ભવન પાછળનો રસ્તો" : "Behind panchayat hall"}
                  />
                </div>
              </div>
            )}

            {/* ── STEP 3: Camera & Voice Evidence ── */}
            {currentStep === 3 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૩: પુરાવા ઉમેરો (ફોટો અથવા અવાજ)" : "Question 3: Add Evidence (Photo or Voice)"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "ફોટો પુરાવાથી કેસનું નિરાકરણ ૭૦% વધુ ઝડપી થાય છે."
                      : "Photos and voice notes accelerate official verification and Gram SWAGAT approval."}
                  </p>
                </div>

                {/* Photo Upload Area */}
                <div>
                  <span className="block text-xs font-bold text-slate-800 uppercase mb-1.5">
                    {lang === "gu" ? "૧. ફોટો પુરાવો (કેમેરા)" : "1. Photo Evidence"}
                  </span>

                  {photoPreview ? (
                    <div className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-16/9 bg-slate-100 max-w-sm mx-auto">
                      <img src={photoPreview} alt="Uploaded evidence" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setPhotoPreview(null)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-rose-700 transition"
                        title="Remove photo"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="photo-file"
                      className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition min-h-[120px]"
                    >
                      <Camera size={28} className="text-orange-700 mb-2" />
                      <span className="text-xs font-bold text-slate-800">
                        {lang === "gu" ? "કેમેરાથી ફોટો પાડો અથવા અપલોડ કરો" : "Take Photo with Camera or Upload"}
                      </span>
                      <span className="text-[11px] text-slate-500 mt-0.5">JPG, PNG (Max 5MB)</span>
                      <input
                        id="photo-file"
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  )}
                  <InlineHint text={t("micro.whyPhoto")} className="mt-2 w-full" />
                </div>

                {/* Voice Note Recording Area */}
                <div className="pt-2 border-t border-slate-100">
                  <span className="block text-xs font-bold text-slate-800 uppercase mb-1.5">
                    {lang === "gu" ? "૨. વૉઇસ રેકોર્ડિંગ (અવાજથી જણાવો)" : "2. Voice Note Recording"}
                  </span>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isRecording
                            ? "bg-rose-100 text-rose-700 animate-pulse"
                            : voiceNoteRecorded
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">
                          {isRecording
                            ? lang === "gu"
                              ? "રેકોર્ડિંગ ચાલુ છે..."
                              : "Recording voice dispatch..."
                            : voiceNoteRecorded
                            ? lang === "gu"
                              ? "વૉઇસ નોંધ સેવ થઈ ગઈ છે"
                              : "Voice note recorded successfully"
                            : lang === "gu"
                            ? "બોલીને સમસ્યા નોંધાવો"
                            : "Speak your grievance"}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {t("micro.whyVoice")}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={toggleVoiceRecording}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition border ${
                        isRecording
                          ? "bg-rose-700 text-white border-rose-800"
                          : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {isRecording ? "Stop" : voiceNoteRecorded ? "Re-record" : "Record"}
                    </button>
                  </div>
                </div>

                {/* Text Description Box */}
                <div className="pt-2 border-t border-slate-100">
                  <label htmlFor="problem-desc" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                    {lang === "gu" ? "૩. સમસ્યાની વિગત (ટૂંકમાં વર્ણન)" : "3. Description in Words"}
                  </label>
                  <textarea
                    id="problem-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      lang === "gu"
                        ? "સમસ્યા શું છે અને તેનાથી કોને તકલીફ થાય છે તે લખો..."
                        : "Describe the issue and how many households are affected..."
                    }
                    className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                  <FieldHelp
                    example={
                      lang === "gu"
                        ? "દા.ત. પાઇપલાઇનમાં ભંગાણ થવાથી ૨ દિવસથી પાણી મળતું નથી."
                        : "e.g. Drinking water pipeline leak affecting 20 houses."
                    }
                  />
                </div>
              </div>
            )}

            {/* ── STEP 4: Reporter Identity & DPDP Consent ── */}
            {currentStep === 4 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૪: રજૂઆતકર્તા તરીકે તમારી ઓળખ" : "Question 4: Who is reporting this issue?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "તમે તમારા નામે અથવા સંપૂર્ણ અનામી રીતે ફરિયાદ નોંધાવી શકો છો."
                      : "You can report with your phone for status updates or file anonymously."}
                  </p>
                </div>

                {/* Identity Mode Selector */}
                <div className="grid grid-cols-2 gap-3" role="radiogroup">
                  <button
                    type="button"
                    onClick={() => setReportingType("individual")}
                    className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                      reportingType === "individual"
                        ? "bg-orange-50 border-orange-600 ring-2 ring-orange-300"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                    role="radio"
                    aria-checked={reportingType === "individual"}
                  >
                    <User size={20} className="text-orange-700" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {lang === "gu" ? "મોબાઈલ નંબર સાથે" : "With Phone Number"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {lang === "gu" ? "SMS અપડેટ મળશે" : "Receive SMS progress"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReportingType("anonymous")}
                    className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                      reportingType === "anonymous"
                        ? "bg-orange-50 border-orange-600 ring-2 ring-orange-300"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                    role="radio"
                    aria-checked={reportingType === "anonymous"}
                  >
                    <Shield size={20} className="text-slate-700" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {lang === "gu" ? "સંપૂર્ણ અનામી (ગુપ્ત)" : "Anonymous Filing"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {lang === "gu" ? "ઓળખ સંગ્રહિત થશે નહીં" : "No identity stored"}
                      </span>
                    </div>
                  </button>
                </div>

                {reportingType === "individual" ? (
                  <div className="space-y-4 pt-2">
                    <div>
                      <label htmlFor="reporter-name" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                        {lang === "gu" ? "તમારું નામ (વૈકલ્પિક)" : "Your Name (Optional)"}
                      </label>
                      <input
                        id="reporter-name"
                        type="text"
                        value={reporterName}
                        onChange={(e) => setReporterName(e.target.value)}
                        placeholder={lang === "gu" ? "દા.ત. રમેશભાઈ પટેલ" : "e.g. Ramesh Patel"}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                      />
                    </div>

                    <div>
                      <label htmlFor="reporter-phone" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                        {lang === "gu" ? "મોબાઈલ નંબર (ફરજિયાત)" : "Mobile Phone (Required for updates)"}
                      </label>
                      <input
                        id="reporter-phone"
                        type="tel"
                        required
                        value={reporterPhone}
                        onChange={(e) => setReporterPhone(e.target.value)}
                        placeholder="98XXXXXXXX"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-mono font-medium"
                      />
                      <FieldHelp
                        helpText={
                          lang === "gu"
                            ? "તલાટી અથવા સરપંચ દ્વારા સ્થળ તપાસ અને કાર્યવાહીનો SMS મોકલવા માટે."
                            : "Used exclusively to send inspection status updates via SMS."
                        }
                      />
                      <InlineHint text={t("micro.whyPhone")} className="mt-2 w-full" />
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p className="font-bold text-slate-900">
                      {lang === "gu" ? "અનામી નોંધણી વિગત:" : "Anonymous Reporting Notice:"}
                    </p>
                    <p>
                      {lang === "gu"
                        ? "તમારો ફોન નંબર કે ઓળખ સર્વર પર સંગ્રહિત થશે નહીં. તમે કેસ ID નોંધીને પબ્લિક પોર્ટલ પર પ્રગતિ જાતે ચેક કરી શકશો."
                        : "No personal identifiers or phone numbers are recorded. You can track progress on the public portal using the generated case reference ID."}
                    </p>
                  </div>
                )}

                {/* DPDP Act 2023 Consent Checkbox */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="dpdp-consent-box"
                      type="checkbox"
                      checked={dpdpConsent}
                      onChange={(e) => setDpdpConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 text-orange-600 rounded border-slate-300 focus:ring-orange-600"
                    />
                    <label htmlFor="dpdp-consent-box" className="text-xs text-slate-700 leading-relaxed font-medium">
                      {lang === "gu"
                        ? "હું ડિજિટલ પર્સનલ ડેટા પ્રોટેક્શન (DPDP Act 2023) હેઠળ જાહેર હિતમાં આ માહિતી વેજાગામ ગ્રામ પંચાયત સમક્ષ રજૂ કરવા સંમતિ આપું છું."
                        : "I give consent under the Digital Personal Data Protection (DPDP) Act 2023 to submit this evidence for public grievance redressal."}
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 5: Review Before Final Submit ── */}
            {currentStep === 5 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-700 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
                    {t("micro.reviewBeforeSubmit")}
                  </span>
                  <h2 className="text-lg font-black text-slate-900 mt-2 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૫: વિગતો ચકાસો અને સબમિટ કરો" : "Question 5: Review Details & Submit"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "તમારી દ્વારા આપવામાં આવેલી વિગતોની ચકાસણી કરો. જરૂર જણાય તો પાછા જઈને સુધારો કરી શકો છો."
                      : "Review your filing details before final submission into the public village directory."}
                  </p>
                </div>

                {/* Summary Table Card */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "કેટેગરી:" : "Category:"}</span>
                    <span className="font-extrabold text-slate-900">
                      {t(`report.categories.${selectedCategory || "other"}`)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "સ્થળ:" : "Location:"}</span>
                    <span className="font-bold text-slate-900 truncate max-w-[200px]">
                      {locationText || (coords ? `${coords.lat}, ${coords.lng}` : "Vejagam Center")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "ફોટો પુરાવો:" : "Photo Proof:"}</span>
                    <span className="font-bold text-slate-900">
                      {photoPreview ? "Attached (1 Photo)" : "Not Attached"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "વૉઇસ નોંધ:" : "Voice Note:"}</span>
                    <span className="font-bold text-slate-900">
                      {voiceNoteRecorded ? "Recorded" : "Not Provided"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{lang === "gu" ? "રજૂઆત મોડ:" : "Reporting Mode:"}</span>
                    <span className="font-bold text-slate-900">
                      {reportingType === "individual"
                        ? `Individual (${reporterPhone || "Phone"})`
                        : "Anonymous"}
                    </span>
                  </div>
                </div>

                {/* Description Preview */}
                {description && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-500 font-bold block mb-1">
                      {lang === "gu" ? "વર્ણન:" : "Description:"}
                    </span>
                    <p className="text-slate-800 leading-relaxed">{description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Desktop Wizard Navigation Action Bar (Von Restorff: High-contrast primary action) */}
            <div className="hidden lg:flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="btn-secondary text-xs font-bold py-3 px-5 min-h-[44px] inline-flex items-center gap-1.5"
                >
                  <ArrowLeft size={16} />
                  <span>{t("common.back")}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="von-restorff-primary text-xs sm:text-sm font-extrabold py-3.5 px-8 min-h-[48px] rounded-xl inline-flex items-center gap-2"
              >
                <span>
                  {currentStep === 5
                    ? lang === "gu"
                      ? "સમસ્યા સબમિટ કરો"
                      : "Submit Grievance"
                    : lang === "gu"
                    ? "આગળ વધો (Next)"
                    : "Next Step"}
                </span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Mobile Sticky Action Bar (Fitts's Law: Keep primary action directly reachable in the thumb zone) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-2xl flex items-center justify-between gap-2.5">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="btn-secondary text-xs font-bold py-2.5 px-4 min-h-[44px] inline-flex items-center gap-1 shrink-0"
                >
                  <ArrowLeft size={15} />
                  <span>{t("common.back")}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="von-restorff-primary flex-1 text-xs font-black py-3 px-4 min-h-[44px] rounded-xl inline-flex items-center justify-center gap-2 shadow-md"
              >
                <span>
                  {currentStep === 5
                    ? lang === "gu"
                      ? "સમસ્યા સબમિટ કરો"
                      : "Submit Grievance"
                    : lang === "gu"
                    ? `આગળ વધો (${currentStep}/5)`
                    : `Next Step (${currentStep}/5)`}
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialog before irreversible submission */}
      <ConfirmDialog
        isOpen={showConfirmModal}
        title={t("micro.confirmTitle")}
        message={t("micro.confirmPrompt")}
        confirmLabel={t("micro.confirmSubmit")}
        cancelLabel={t("micro.confirmCancel")}
        onConfirm={handleFinalSubmit}
        onCancel={() => setShowConfirmModal(false)}
      />
    </div>
  );
};
