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
  Sparkles,
} from "lucide-react";
import type { ProblemCategory, Problem } from "../types";
import { problems as defaultProblems } from "../data";
import { useToast } from "../context/ToastContext";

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
  const [locationType, setLocationType] = useState<"gps" | "manual">("gps");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationText, setLocationText] = useState<string>("");
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [description, setDescription] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedVoice, setRecordedVoice] = useState<boolean>(false);
  const [reportingType, setReportingType] = useState<"individual" | "anonymous" | "villageGroup">("individual");
  const [reporterName, setReporterName] = useState<string>("");
  const [reporterPhone, setReporterPhone] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [draftRestored, setDraftRestored] = useState<boolean>(false);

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
        setDraftRestored(true);
      } catch (err) {
        console.error("Draft load failed", err);
      }
    }
  }, []);

  // Autosave draft
  useEffect(() => {
    if (!isSubmitted) {
      const draft = {
        selectedCategory,
        photoPreview,
        locationText,
        coords,
        description,
        reportingType,
        reporterName,
        reporterPhone,
      };
      localStorage.setItem("vejagam_report_draft", JSON.stringify(draft));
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

  const handleCategorySelect = (cat: ProblemCategory) => {
    setSelectedCategory(cat);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        showToast(
          lang === "gu" ? "ફોટો પુરાવો અપલોડ થયો!" : "Photo evidence attached!",
          "success"
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetGPS = () => {
    setGpsLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
          });
          setGpsLoading(false);
          showToast(
            lang === "gu"
              ? "GPS ભૌગોલિક સ્થાન સફળતાપૂર્વક મેળવાયું!"
              : "GPS coordinates locked!",
            "success"
          );
        },
        () => {
          // Fallback to Vejagam center
          setCoords({ lat: 22.27, lng: 70.82 });
          setGpsLoading(false);
          showToast("Using default Vejagam coordinate baseline", "info");
        },
        { timeout: 8000 }
      );
    } else {
      setCoords({ lat: 22.27, lng: 70.82 });
      setGpsLoading(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setRecordedVoice(true);
      showToast(
        lang === "gu"
          ? "વૉઇસ નોંધ રેકોર્ડ થઈ ગઈ છે!"
          : "Voice note recorded successfully!",
        "success"
      );
    } else {
      setIsRecording(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProblem: Problem = {
      id: "p" + (defaultProblems.length + 1) + "-" + Date.now().toString().slice(-4),
      title: {
        gu: `નાગરિક રજૂઆત: ${t(`report.categories.${selectedCategory || "other"}`)}`,
        en: `Citizen Filing: ${t(`report.categories.${selectedCategory || "other"}`)}`,
      },
      category: (selectedCategory as ProblemCategory) || "other",
      type: "advocacy",
      description: {
        gu: description || "વિગત વગર નોંધાયેલ રજૂઆત.",
        en: description || "Recorded citizen grievance without extended text.",
      },
      location: coords || { lat: 22.27, lng: 70.82 },
      affectedHouseholds: 12,
      affectedPeople: 45,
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

    // Save to localStorage problems
    try {
      const existing = JSON.parse(localStorage.getItem("vejagam_custom_problems") || "[]");
      localStorage.setItem("vejagam_custom_problems", JSON.stringify([newProblem, ...existing]));
      localStorage.removeItem("vejagam_report_draft");
    } catch {}

    setIsSubmitted(true);
    showToast(
      lang === "gu"
        ? "તમારી ફરિયાદ સફળતાપૂર્વક નોંધાઈ ગઈ છે! કેસ ID જનરેટ થયો છે."
        : "Problem reported successfully! Case ID generated.",
      "success"
    );
  };

  const categories: { key: ProblemCategory; icon: React.ReactNode; label: string }[] = [
    { key: "water", icon: <Droplet className="w-5 h-5 text-sky-500" />, label: t("report.categories.water") },
    { key: "sanitation", icon: <Trash2 className="w-5 h-5 text-emerald-500" />, label: t("report.categories.sanitation") },
    { key: "roads", icon: <Navigation className="w-5 h-5 text-amber-500" />, label: t("report.categories.roads") },
    { key: "health", icon: <Activity className="w-5 h-5 text-rose-500" />, label: t("report.categories.health") },
    { key: "education", icon: <GraduationCap className="w-5 h-5 text-indigo-500" />, label: t("report.categories.education") },
    { key: "transport", icon: <Bus className="w-5 h-5 text-blue-500" />, label: t("report.categories.transport") },
    { key: "infrastructure", icon: <Home className="w-5 h-5 text-orange-500" />, label: t("report.categories.infrastructure") },
    { key: "connectivity", icon: <Wifi className="w-5 h-5 text-violet-500" />, label: t("report.categories.connectivity") },
    { key: "other", icon: <HelpCircle className="w-5 h-5 text-gray-500" />, label: t("report.categories.other") },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ── */}
      <div className="bg-[#070f1e] text-white border-b border-white/5 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-[11px] uppercase tracking-wider font-extrabold text-amber-400 bg-white/10 px-3.5 py-1.5 rounded-full mb-3.5 inline-block border border-white/10">
            {lang === "gu" ? "ઓનલાઇન નાગરિક ફરિયાદ ફોર્મ" : "Citizen Grievance Redressal Gateway"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {t("report.title")}
          </h1>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mt-2 font-normal">
            {lang === "gu"
              ? "પુરાવા અને જીઓ-કોઓર્ડિનેટ્સ સાથે સમસ્યા નોંધાવો. ૨૪ કલાકમાં ગ્રામ પંચાયત દ્વારા પ્રાથમિક સમીક્ષા કરાશે."
              : "File a community grievance with photo evidence and GPS coordinates for direct Panchayat follow-up."}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        {/* Submitted Confirmation State */}
        {isSubmitted ? (
          <div className="bento-card p-8 sm:p-12 text-center animate-toast-spring">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-ux4g-navy-950 mb-2">
              {lang === "gu" ? "સમસ્યા સફળતાપૂર્વક નોંધાઈ ગઈ છે!" : "Grievance Successfully Recorded!"}
            </h2>
            <p className="text-sm text-gray-600 max-w-lg mx-auto mb-6 leading-relaxed">
              {t("report.success")}
            </p>
            <div className="p-4 bg-ux4g-navy-50 rounded-xl max-w-md mx-auto mb-8 border border-ux4g-navy-100 text-xs text-left space-y-1.5 font-medium">
              <div className="flex justify-between">
                <span className="text-gray-500">Department:</span>
                <span className="font-bold text-gray-900">Vejagam Gram Panchayat</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Service SLA:</span>
                <span className="font-bold text-emerald-700">48-Hour Initial Verification</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tracking Reference:</span>
                <span className="font-mono font-bold text-ux4g-navy-900">VEJ-GRV-2026-LIVE</span>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <Link to="/problems" className="ux4g-btn ux4g-btn-primary px-6 py-2.5 text-xs font-bold">
                {lang === "gu" ? "બધી સમસ્યાઓ જુઓ" : "View All Problems"}
              </Link>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(1);
                  setSelectedCategory("");
                  setPhotoPreview(null);
                  setDescription("");
                }}
                className="ux4g-btn bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 text-xs font-semibold"
              >
                {lang === "gu" ? "બીજી સમસ્યા નોંધાવો" : "Report Another Issue"}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* ── Step Progress Indicator ── */}
            <div className="bento-card p-5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                <span>
                  {lang === "gu" ? `પગલું ${currentStep} / 5:` : `Step ${currentStep} of 5:`} {t(`report.step${currentStep}` as any)}
                </span>
                <span className="text-blue-950 font-mono font-extrabold">{currentStep * 20}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-700 to-orange-500 rounded-full transition-all duration-300"
                  style={{ width: `${currentStep * 20}%` }}
                />
              </div>

              {draftRestored && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                  <Save size={13} />
                  <span>
                    {lang === "gu"
                      ? "તમારી અગાઉની ડ્રાફ્ટ વિગતો પુનઃસ્થાપિત કરવામાં આવી છે."
                      : "Previous autosaved report draft restored."}
                  </span>
                </div>
              )}
            </div>

            {/* ── Step Content ── */}
            <div className="bento-card p-6 sm:p-8">
              {/* Step 1: Category */}
              {currentStep === 1 && (
                <div className="space-y-5 animate-toast-in">
                  <div>
                    <h2 className="text-lg font-extrabold text-ux4g-navy-950 mb-1">
                      {t("report.step1")}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {t("report.chooseCategory")}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {categories.map((cat) => {
                      const isSelected = selectedCategory === cat.key;
                      return (
                        <button
                          key={cat.key}
                          type="button"
                          onClick={() => handleCategorySelect(cat.key)}
                          className={`p-4 rounded-xl border text-left transition flex flex-col justify-between h-24 ${
                            isSelected
                              ? "bg-ux4g-navy-900 text-white border-ux4g-navy-900 shadow-md ring-2 ring-ux4g-saffron-400"
                              : "bg-slate-50 hover:bg-slate-100 text-gray-800 border-gray-200"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <div className={isSelected ? "text-ux4g-saffron-400" : ""}>
                              {cat.icon}
                            </div>
                            {isSelected && <Check size={16} className="text-ux4g-saffron-400" />}
                          </div>
                          <span className="text-xs font-bold leading-tight block">
                            {cat.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Photo */}
              {currentStep === 2 && (
                <div className="space-y-5 animate-toast-in">
                  <div>
                    <h2 className="text-lg font-extrabold text-ux4g-navy-950 mb-1">
                      {t("report.step2")}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {lang === "gu"
                        ? "ફોટો પુરાવા સમસ્યાની ઝડપી ચકાસણીમાં મદદ કરે છે."
                        : "Visual evidence ensures priority verification by village inspectors."}
                    </p>
                  </div>

                  {photoPreview ? (
                    <div className="relative rounded-2xl overflow-hidden border border-gray-200 aspect-16/9 bg-black">
                      <img
                        src={photoPreview}
                        alt="Evidence preview"
                        className="w-full h-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setPhotoPreview(null)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-gray-300 hover:border-ux4g-navy-800 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer bg-slate-50 transition group">
                      <div className="w-14 h-14 rounded-2xl bg-white text-ux4g-navy-900 flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
                        <Camera className="w-7 h-7" />
                      </div>
                      <span className="text-sm font-bold text-gray-800">
                        {t("report.takePhoto")} / {t("report.uploadPhoto")}
                      </span>
                      <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              )}

              {/* Step 3: Location */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-toast-in">
                  <div>
                    <h2 className="text-lg font-extrabold text-ux4g-navy-950 mb-1">
                      {t("report.step3")}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {lang === "gu"
                        ? "તમારું ભૌગોલિક સ્થાન આપમેળે લોક કરો અથવા વિસ્તાર લખો."
                        : "Lock your on-ground GPS coordinates or enter village landmark."}
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 rounded-2xl border border-gray-200 text-center space-y-3">
                    <button
                      type="button"
                      onClick={handleGetGPS}
                      disabled={gpsLoading}
                      className="ux4g-btn ux4g-btn-primary px-6 py-3 text-xs font-bold gap-2"
                    >
                      <MapPin size={16} className="text-ux4g-saffron-400" />
                      <span>{gpsLoading ? "Acquiring GPS..." : t("report.autoGPS")}</span>
                    </button>

                    {coords && (
                      <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-mono font-semibold">
                        Locked: Lat {coords.lat}, Lng {coords.lng}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "gu" ? "વિસ્તાર / ફળિયાનું નામ" : "Area or Landmark Description"}
                    </label>
                    <input
                      type="text"
                      placeholder={lang === "gu" ? "દા.ત. શમશાન પાસે, પટેલ વાડી રોડ" : "e.g. Near Ramji Temple, Primary School Road"}
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 font-medium"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Description */}
              {currentStep === 4 && (
                <div className="space-y-5 animate-toast-in">
                  <div>
                    <h2 className="text-lg font-extrabold text-ux4g-navy-950 mb-1">
                      {t("report.step4")}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {t("report.typeOrVoice")}
                    </p>
                  </div>

                  <div>
                    <textarea
                      rows={5}
                      placeholder={lang === "gu" ? "સમસ્યા વિશે વિગતવાર લખો... કેટલા પરિવારો પ્રભાવિત છે? કેટલા સમયથી આ પ્રશ્ન છે?" : "Describe the grievance... How long has it persisted? How many households are affected?"}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full text-xs p-3.5 rounded-xl border border-gray-300 font-medium leading-relaxed"
                    />
                  </div>

                  {/* Voice note simulation */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleRecording}
                        className={`p-3 rounded-full transition ${
                          isRecording
                            ? "bg-rose-500 text-white animate-pulse"
                            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                        }`}
                      >
                        {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                      </button>
                      <div>
                        <span className="text-xs font-bold text-gray-800 block">
                          {isRecording
                            ? (lang === "gu" ? "રેકોર્ડિંગ ચાલુ છે..." : "Recording in progress...")
                            : recordedVoice
                            ? (lang === "gu" ? "વૉઇસ નોંધ તૈયાર છે (૦:૨૪)" : "Voice note attached (0:24)")
                            : (lang === "gu" ? "બોલીને સમસ્યા નોંધાવો" : "Record voice note")}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {isRecording ? "Click to finish" : "Audio will be transcribed in Gujarati"}
                        </span>
                      </div>
                    </div>

                    {isRecording && (
                      <div className="flex items-center gap-1 h-6">
                        <span className="w-1 bg-rose-500 rounded-full wave-bar-1" />
                        <span className="w-1 bg-rose-500 rounded-full wave-bar-2" />
                        <span className="w-1 bg-rose-500 rounded-full wave-bar-3" />
                        <span className="w-1 bg-rose-500 rounded-full wave-bar-4" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 5: Citizen Contact */}
              {currentStep === 5 && (
                <div className="space-y-5 animate-toast-in">
                  <div>
                    <h2 className="text-lg font-extrabold text-ux4g-navy-950 mb-1">
                      {t("report.step5")}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {lang === "gu"
                        ? "તમારી માહિતી પંચાયત સમીક્ષા સુધી સુરક્ષિત રહેશે."
                        : "Your details remain confidential under Gujarat Data Protection standards."}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { type: "individual", label: lang === "gu" ? "વ્યક્તિગત" : "Individual" },
                      { type: "anonymous", label: t("report.anonymous") },
                      { type: "villageGroup", label: t("report.villageGroup") },
                    ].map((mode) => (
                      <button
                        key={mode.type}
                        type="button"
                        onClick={() => setReportingType(mode.type as any)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                          reportingType === mode.type
                            ? "bg-ux4g-navy-900 text-white border-ux4g-navy-900 shadow-xs"
                            : "bg-slate-50 text-gray-700 border-gray-200"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>

                  {reportingType !== "anonymous" && (
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {t("report.name")}
                        </label>
                        <input
                          type="text"
                          placeholder={lang === "gu" ? "તમારું પૂરું નામ" : "Full Name"}
                          value={reporterName}
                          onChange={(e) => setReporterName(e.target.value)}
                          className="w-full text-xs p-3 rounded-xl border border-gray-300 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          {t("report.phone")}
                        </label>
                        <input
                          type="tel"
                          placeholder="9876543210"
                          value={reporterPhone}
                          onChange={(e) => setReporterPhone(e.target.value)}
                          className="w-full text-xs p-3 rounded-xl border border-gray-300 font-mono font-medium"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── Navigation Buttons ── */}
              <div className="flex items-center justify-between pt-8 border-t border-gray-100 mt-8">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => s - 1)}
                    className="ux4g-btn bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs px-5 py-2.5 font-bold flex items-center gap-1.5"
                  >
                    <ArrowLeft size={14} />
                    <span>{t("common.back")}</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 5 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => s + 1)}
                    className="ux4g-btn ux4g-btn-primary text-xs px-6 py-2.5 font-bold flex items-center gap-1.5"
                  >
                    <span>{lang === "gu" ? "આગળનું પગલું" : "Next Step"}</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="ux4g-btn ux4g-btn-saffron text-xs px-7 py-3 font-bold flex items-center gap-2 shadow-md"
                  >
                    <CheckCircle size={16} />
                    <span>{t("report.submit")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
