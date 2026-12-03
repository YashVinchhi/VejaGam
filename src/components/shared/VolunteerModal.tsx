import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { X, CheckCircle, Heart, User, Phone, Briefcase, Calendar, MessageSquare } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import { FormFieldError } from "./FormFieldError";
import {
  VOLUNTEER_AVAILABILITIES,
  VOLUNTEER_SKILLS,
  getVolunteerAvailabilityLabel,
  getVolunteerSkillLabel,
  registerVolunteer,
} from "../../data/volunteerService";
import type { VolunteerSubmission } from "../../types";

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedSkill?: string;
}

export const VolunteerModal: React.FC<VolunteerModalProps> = ({
  isOpen,
  onClose,
  preselectedSkill = "",
}) => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [skill, setSkill] = useState(preselectedSkill);
  const [availability, setAvailability] = useState("weekend");
  const [notes, setNotes] = useState("");
  const [submittedVolunteer, setSubmittedVolunteer] = useState<VolunteerSubmission | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorSuggestion, setErrorSuggestion] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setSkill(preselectedSkill || "");
      setErrorMessage(null);
      setErrorSuggestion(null);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose, preselectedSkill]);

  if (!isOpen) return null;

  const clearErrors = () => {
    if (errorMessage) setErrorMessage(null);
    if (errorSuggestion) setErrorSuggestion(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    const result = registerVolunteer({
      name,
      phone,
      skill,
      availability,
      notes,
    });

    if (!result.ok || !result.volunteer) {
      const msg =
        result.error?.[lang] ??
        (lang === "gu"
          ? "સ્વયંસેવક નોંધણી પૂર્ણ થઈ શકી નથી."
          : "Could not complete volunteer registration.");
      setErrorMessage(msg);
      setErrorSuggestion(result.suggestion?.[lang] ?? null);
      showToast(msg, result.status === "duplicate" ? "warning" : "error");
      return;
    }

    setSubmittedVolunteer(result.volunteer);
    showToast(
      lang === "gu"
        ? `સ્વયંસેવક નોંધણી સફળ થઈ, આભાર ${result.volunteer.name}!`
        : `Volunteer registration successful, thank you ${result.volunteer.name}!`,
      "success"
    );
  };

  const handleResetAndClose = () => {
    setSubmittedVolunteer(null);
    setName("");
    setPhone("");
    setSkill(preselectedSkill || "");
    setAvailability("weekend");
    setNotes("");
    setErrorMessage(null);
    setErrorSuggestion(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-gray-100 p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label={lang === "gu" ? "બંધ કરો" : "Close modal"}
          className="absolute top-5 right-5 p-2 text-slate-600 hover:text-slate-900 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <X size={20} />
        </button>

        {submittedVolunteer ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {lang === "gu" ? "સ્વયંસેવક નોંધણી સફળ!" : "Volunteer Registration Received!"}
            </h3>
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              {lang === "gu"
                ? "વેજાગામ ગ્રામ વિકાસમાં તમારી સેવા આપવા બદલ આભાર. અમારી ટીમ આગામી કેમ્પ અથવા પ્રોજેક્ટ માટે ટૂંક સમયમાં તમારો સંપર્ક કરશે."
                : "Thank you for pledging your skills to Vejagam. The village coordination team will contact you for the upcoming project schedule."}
            </p>
            <div className="mb-6 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left space-y-1">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{lang === "gu" ? "નામ:" : "Applicant:"}</span>
                <span className="font-bold text-slate-900">{submittedVolunteer.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{lang === "gu" ? "કુશળતા:" : "Skill:"}</span>
                <span className="font-bold text-slate-900">
                  {getVolunteerSkillLabel(submittedVolunteer.skill, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{lang === "gu" ? "ઉપલબ્ધતા:" : "Availability:"}</span>
                <span className="font-bold text-slate-900">
                  {getVolunteerAvailabilityLabel(submittedVolunteer.availability, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{lang === "gu" ? "સ્થિતિ:" : "Status:"}</span>
                <span className="font-bold text-amber-700">
                  {lang === "gu" ? "બાકી (સમીક્ષા હેઠળ)" : "Pending Review"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="bg-primary-700 text-white font-medium px-6 py-2.5 rounded-xl hover:bg-primary-800 transition-colors"
            >
              {lang === "gu" ? "સમાપ્ત કરો" : "Done"}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2 text-primary-700 font-bold text-xs uppercase tracking-wider">
              <Heart size={16} />
              {lang === "gu" ? "કુશળ સ્વયંસેવક જોડાણ" : "Skilled Volunteer Sign-Up"}
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {lang === "gu" ? "તમારો સમય અને કુશળતા આપો" : "Give Your Professional Skills"}
            </h2>
            <p className="text-xs text-gray-600 mb-5">
              {lang === "gu"
                ? "વેજાગામના વિકાસ પ્રોજેક્ટ્સમાં વિષય નિષ્ણાતોની ભૂમિકા નિર્ણાયક છે."
                : "Match your domain expertise with high-impact community tasks in Vejagam."}
            </p>

            {errorMessage && (
              <div className="mb-4">
                <FormFieldError error={errorMessage} suggestion={errorSuggestion} />
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm">
              <div>
                <label htmlFor="volunteer-name" className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "પૂરું નામ" : "Full Name"} *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    id="volunteer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearErrors();
                    }}
                    placeholder={lang === "gu" ? "દા.ત. ડૉ. નિલેશ પટેલ" : "e.g. Dr. Nilesh Patel"}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-phone" className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "મોબાઇલ નંબર (WhatsApp)" : "Phone / WhatsApp"} *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    id="volunteer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearErrors();
                    }}
                    placeholder="98XXXXXXXX"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-skill" className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "તમારી કુશળતા / કાર્યક્ષેત્ર" : "Skill / Expertise Category"} *
                </label>
                <div className="relative">
                  <Briefcase size={16} className="absolute left-3 top-3 text-gray-400" />
                  <select
                    id="volunteer-skill"
                    required
                    value={skill}
                    onChange={(e) => {
                      setSkill(e.target.value);
                      clearErrors();
                    }}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                  >
                    <option value="">
                      {lang === "gu" ? "— કેટેગરી પસંદ કરો —" : "— Select Domain —"}
                    </option>
                    {VOLUNTEER_SKILLS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === "gu" ? opt.gu : opt.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-availability" className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "સમય ઉપલબ્ધતા" : "Availability"} *
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-3 text-gray-400" />
                  <select
                    id="volunteer-availability"
                    value={availability}
                    onChange={(e) => {
                      setAvailability(e.target.value);
                      clearErrors();
                    }}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                  >
                    {VOLUNTEER_AVAILABILITIES.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === "gu" ? opt.gu : opt.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-notes" className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "વિશેષ નોંધ (વૈકલ્પિક)" : "Notes or Past Experience (Optional)"}
                </label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3 top-3 text-gray-400" />
                  <textarea
                    id="volunteer-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      clearErrors();
                    }}
                    placeholder={lang === "gu" ? "અગાઉ કોઈ ગ્રામીણ કેમ્પ કે કાર્યમાં સેવા આપી હોય તો..." : "Brief notes on how you would like to help..."}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-primary-700 text-white font-semibold hover:bg-primary-800 transition-colors shadow-sm"
              >
                {lang === "gu" ? "સ્વયંસેવક તરીકે નોંધાવો" : "Register as Volunteer"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
