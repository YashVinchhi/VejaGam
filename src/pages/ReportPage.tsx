import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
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
} from "lucide-react";
import type { ProblemCategory } from "../types";

export const ReportPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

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

  // Category Configuration
  const categories: { key: ProblemCategory; icon: React.ReactNode; labelKey: string }[] = [
    { key: "water", icon: <Droplet size={28} />, labelKey: "report.categories.water" },
    { key: "sanitation", icon: <Trash2 size={28} />, labelKey: "report.categories.sanitation" },
    { key: "roads", icon: <Navigation size={28} />, labelKey: "report.categories.roads" },
    { key: "health", icon: <Activity size={28} />, labelKey: "report.categories.health" },
    { key: "education", icon: <GraduationCap size={28} />, labelKey: "report.categories.education" },
    { key: "transport", icon: <Bus size={28} />, labelKey: "report.categories.transport" },
    { key: "infrastructure", icon: <Home size={28} />, labelKey: "report.categories.infrastructure" },
    { key: "connectivity", icon: <Wifi size={28} />, labelKey: "report.categories.connectivity" },
    { key: "other", icon: <HelpCircle size={28} />, labelKey: "report.categories.other" },
  ];

  // Photo Handling
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // GPS Location Trigger
  const handleGetLocation = () => {
    setGpsLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: Number(position.coords.latitude.toFixed(5)),
            lng: Number(position.coords.longitude.toFixed(5)),
          });
          setLocationText(
            lang === "gu"
              ? `GPS સ્થાન પ્રાપ્ત: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
              : `GPS Captured: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
          );
          setGpsLoading(false);
        },
        () => {
          // Fallback to default Vejagam coordinate
          setCoords({ lat: 22.27, lng: 70.82 });
          setLocationText(
            lang === "gu" ? "વેજાગામ મુખ્ય ચોક (ડિફોલ્ટ પિન)" : "Vejagam Center (Default Pin)"
          );
          setGpsLoading(false);
        },
        { timeout: 8000 }
      );
    } else {
      setCoords({ lat: 22.27, lng: 70.82 });
      setLocationText("Vejagam Center");
      setGpsLoading(false);
    }
  };

  // Toggle Voice Note simulation
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setRecordedVoice(true);
    } else {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setRecordedVoice(true);
      }, 3500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl p-8 border border-green-100 shadow-lg">
          <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={36} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {lang === "gu" ? "સમસ્યા સફળતાપૂર્વક નોંધાઈ ગઈ!" : "Problem Reported Successfully!"}
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {t("report.success")}
          </p>

          <div className="bg-gray-50 rounded-2xl p-4 text-left text-xs space-y-2 mb-6 border border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-500">{lang === "gu" ? "કેટેગરી:" : "Category:"}</span>
              <span className="font-semibold text-gray-800 capitalize">{selectedCategory}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{lang === "gu" ? "સ્થિતિ:" : "Status:"}</span>
              <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                {lang === "gu" ? "સમીક્ષા હેઠળ (૨૪ કલાક)" : "Under Review (24 hrs)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{lang === "gu" ? "પ્રકાર:" : "Identity:"}</span>
              <span className="font-semibold text-gray-800 capitalize">
                {reportingType === "anonymous"
                  ? t("report.anonymous")
                  : reportingType === "villageGroup"
                  ? t("report.villageGroup")
                  : reporterName || "Individual"}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/problems"
              className="px-6 py-2.5 bg-primary-700 hover:bg-primary-800 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              {lang === "gu" ? "બધી સમસ્યાઓ જુઓ" : "View All Problems"}
            </Link>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setSelectedCategory("");
                setPhotoPreview(null);
                setDescription("");
                setCoords(null);
              }}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-semibold transition-colors"
            >
              {lang === "gu" ? "બીજી સમસ્યા નોંધાવો" : "Report Another"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
          {t("report.title")}
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm">
          {lang === "gu"
            ? "૫ સરળ પગલાંમાં તમારી ફરિયાદ કે જરૂરિયાત પંચાયત સુધી પહોંચાડો"
            : "Submit a verified village issue in 5 simple steps"}
        </p>
      </div>

      {/* Step Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
                step === currentStep
                  ? "bg-primary-700 text-white ring-4 ring-primary-100"
                  : step < currentStep
                  ? "bg-primary-200 text-primary-800"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {step < currentStep ? "✓" : step}
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-primary-700 h-full transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
        <div className="text-center text-xs text-gray-500 mt-2 font-medium">
          {currentStep === 1 && t("report.step1")}
          {currentStep === 2 && t("report.step2")}
          {currentStep === 3 && t("report.step3")}
          {currentStep === 4 && t("report.step4")}
          {currentStep === 5 && t("report.step5")}
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm">
        {/* STEP 1: CATEGORY SELECTION */}
        {currentStep === 1 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t("report.chooseCategory")}
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {lang === "gu"
                ? "સમસ્યાનો યોગ્ય પ્રકાર પસંદ કરો જેથી સંબંધિત સમિતિ તપાસ કરી શકે."
                : "Select the most relevant category for targeted resolution."}
            </p>

            <div className="grid grid-cols-3 gap-3">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all text-center min-h-[100px] ${
                      isSelected
                        ? "border-primary-700 bg-primary-50 text-primary-800 shadow-sm scale-102"
                        : "border-gray-100 hover:border-gray-200 text-gray-600 bg-white"
                    }`}
                  >
                    <div className={isSelected ? "text-primary-700" : "text-gray-400"}>
                      {cat.icon}
                    </div>
                    <span className="text-xs font-semibold mt-2 leading-tight">
                      {t(cat.labelKey)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: PHOTO UPLOAD */}
        {currentStep === 2 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t("report.step2")}
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {lang === "gu"
                ? "સ્થળ પરનો વાસ્તવિક ફોટો પુરાવા તરીકે માન્ય ગણવામાં મદદરૂપ થશે."
                : "A real on-site photo provides undeniable visual proof for verification."}
            </p>

            {photoPreview ? (
              <div className="relative mb-6 rounded-2xl overflow-hidden border border-gray-200">
                <img
                  src={photoPreview}
                  alt="Problem evidence"
                  className="w-full h-64 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotoPreview(null)}
                  className="absolute top-3 right-3 bg-red-600 text-white p-2 rounded-full shadow-md hover:bg-red-700"
                  aria-label="Remove photo"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-200 hover:border-primary-400 rounded-2xl cursor-pointer bg-gray-50 hover:bg-primary-50/30 transition-colors text-center">
                  <Camera size={36} className="text-primary-700 mb-2" />
                  <span className="text-sm font-bold text-gray-800">
                    {t("report.takePhoto")}
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {lang === "gu" ? "કેમેરાથી ફોટો પાડો" : "Use Mobile Camera"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-200 hover:border-primary-400 rounded-2xl cursor-pointer bg-gray-50 hover:bg-primary-50/30 transition-colors text-center">
                  <Upload size={36} className="text-primary-700 mb-2" />
                  <span className="text-sm font-bold text-gray-800">
                    {t("report.uploadPhoto")}
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {lang === "gu" ? "ગેલેરીમાંથી પસંદ કરો" : "Upload from Gallery"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            <p className="text-[11px] text-gray-400 text-center">
              {lang === "gu"
                ? "જો ફોટો અત્યારે ઉપલબ્ધ ન હોય તો પણ તમે આગળ વધી શકો છો."
                : "Photo is recommended but optional. You may proceed without one."}
            </p>
          </div>
        )}

        {/* STEP 3: LOCATION */}
        {currentStep === 3 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t("report.step3")}
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {lang === "gu"
                ? "સમસ્યા કઈ જગ્યાએ છે તેનું જીપીએસ અથવા વિસ્તારનું નામ આપો."
                : "Provide GPS coordinates or describe the exact spot in Vejagam."}
            </p>

            <div className="space-y-4 mb-6">
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={gpsLoading}
                className="w-full flex items-center justify-center gap-3 p-4 bg-primary-50 hover:bg-primary-100 border border-primary-200 text-primary-900 rounded-2xl text-sm font-semibold transition-colors"
              >
                <MapPin size={20} className={gpsLoading ? "animate-bounce" : ""} />
                {gpsLoading
                  ? lang === "gu"
                    ? "જીપીએસ મેળવી રહ્યું છે..."
                    : "Fetching GPS..."
                  : t("report.autoGPS")}
              </button>

              {coords && (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle size={16} />
                  <span>
                    Lat: {coords.lat}, Lng: {coords.lng}
                  </span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {lang === "gu" ? "વિસ્તાર કે સીમનું નામ (લખીને જણાવો)" : "Area or Landmark Description"}
                </label>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder={
                    lang === "gu"
                      ? "દા.ત., જૂના વાવ પાસે, ઉત્તર સીમ, શાળા પાછળ"
                      : "e.g., Near old step-well, Primary School road"
                  }
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: DESCRIPTION & VOICE */}
        {currentStep === 4 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t("report.step4")}
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {t("report.typeOrVoice")}
            </p>

            <div className="space-y-4 mb-6">
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  lang === "gu"
                    ? "સમસ્યા વિશે વિગતવાર લખો: ક્યારથી છે? કેટલા પરિવારોને તકલીફ છે?..."
                    : "Describe the issue in detail: How long has it persisted? How many households are affected?..."
                }
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
              />

              <div className="border border-dashed border-gray-200 p-4 rounded-2xl flex items-center justify-between bg-gray-50">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? "bg-red-600 text-white animate-pulse"
                        : recordedVoice
                        ? "bg-green-600 text-white"
                        : "bg-primary-700 text-white"
                    }`}
                  >
                    {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                  </button>
                  <div>
                    <h5 className="text-xs font-bold text-gray-800">
                      {isRecording
                        ? lang === "gu"
                          ? "રેકોર્ડિંગ ચાલુ છે..."
                          : "Recording voice note..."
                        : recordedVoice
                        ? lang === "gu"
                          ? "વૉઇસ નોટ જોડાયેલ છે ✓"
                          : "Voice note recorded ✓"
                        : lang === "gu"
                        ? "ગુજરાતીમાં બોલીને જણાવો"
                        : "Record Gujarati Voice Note"}
                    </h5>
                    <p className="text-[11px] text-gray-500">
                      {lang === "gu"
                        ? "ઓછું ભણેલા નાગરિકો માટે સરળ વિકલ્પ"
                        : "Accessible voice note for low-literacy reporting"}
                    </p>
                  </div>
                </div>

                {recordedVoice && (
                  <button
                    type="button"
                    onClick={() => setRecordedVoice(false)}
                    className="text-xs text-red-600 font-semibold hover:underline"
                  >
                    {lang === "gu" ? "કાઢી નાખો" : "Delete"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: OPTIONAL REPORTER INFO */}
        {currentStep === 5 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t("report.step5")}
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {lang === "gu"
                ? "તમે અનામી અથવા ગ્રામ જૂથ તરીકે પણ ફરિયાદ નોંધી શકો છો."
                : "You may report with your name, as a village group, or fully anonymously."}
            </p>

            <div className="grid grid-cols-3 gap-2 mb-6">
              <button
                type="button"
                onClick={() => setReportingType("individual")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  reportingType === "individual"
                    ? "border-primary-700 bg-primary-50 text-primary-900"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                {lang === "gu" ? "વ્યક્તિગત" : "Individual"}
              </button>

              <button
                type="button"
                onClick={() => setReportingType("anonymous")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  reportingType === "anonymous"
                    ? "border-primary-700 bg-primary-50 text-primary-900"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                {t("report.anonymous")}
              </button>

              <button
                type="button"
                onClick={() => setReportingType("villageGroup")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  reportingType === "villageGroup"
                    ? "border-primary-700 bg-primary-50 text-primary-900"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                {t("report.villageGroup")}
              </button>
            </div>

            {reportingType !== "anonymous" && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    {reportingType === "villageGroup"
                      ? lang === "gu"
                        ? "જૂથનું નામ (દા.ત. ઉત્તર સીમ ખેડૂત મંડળ)"
                        : "Group / Committee Name"
                      : t("report.name")}
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder={lang === "gu" ? "તમારું નામ" : "Your name"}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    {t("report.phone")} ({lang === "gu" ? "ચકાસણી માટે, ખાનગી રહેશે" : "Confidential for verification"})
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      value={reporterPhone}
                      onChange={(e) => setReporterPhone(e.target.value)}
                      placeholder="+91-XXXXX-XXXXX"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-800 flex items-center gap-2">
              <Shield size={16} className="shrink-0 text-amber-700" />
              <span>
                {lang === "gu"
                  ? "ગોપનીયતા બાંહેધરી: તમારો ફોન નંબર ક્યારેય વેબસાઇટ પર જાહેર થશે નહીં."
                  : "Privacy Guarantee: Phone numbers are strictly never displayed on public pages."}
              </span>
            </div>
          </div>
        )}

        {/* Step Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft size={16} />
              {t("common.back")}
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              disabled={currentStep === 1 && !selectedCategory}
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="px-6 py-2 bg-primary-700 hover:bg-primary-800 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>{lang === "gu" ? "આગળ" : "Next"}</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-8 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <CheckCircle size={18} />
              {t("report.submit")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
