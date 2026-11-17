import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { X, CheckCircle, Heart, User, Phone, Briefcase, Calendar, MessageSquare } from "lucide-react";
import { useToast } from "../../context/ToastContext";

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
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const skillOptions = [
    { value: "doctor", gu: "ડૉક્ટર / હેલ્થ કેમ્પ", en: "Doctor / Health Camp" },
    { value: "engineer", gu: "સિવિલ એન્જિનિયર / સર્વેક્ષક", en: "Civil Engineer / Surveyor" },
    { value: "teacher", gu: "શિક્ષક / ડિજિટલ સાક્ષરતા", en: "Teacher / Education Mentor" },
    { value: "lawyer", gu: "વકીલ (જમીન/મિલકત દસ્તાવેજ)", en: "Lawyer (Land Records Clinic)" },
    { value: "water", gu: "વોટર ટેસ્ટિંગ નિષ્ણાત", en: "Water Quality Testing" },
    { value: "solar", gu: "સોલાર અને ઇલેક્ટ્રિકલ", en: "Solar & Electrical Tech" },
    { value: "digital", gu: "ડિજિટલ સાથી ટ્રેનર", en: "Digital Sathi / Tech Trainer" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    // Save locally
    const existing = JSON.parse(localStorage.getItem("vejagam_volunteers") || "[]");
    existing.push({
      id: Date.now().toString(),
      name,
      phone,
      skill,
      availability,
      notes,
      createdDate: new Date().toISOString(),
    });
    localStorage.setItem("vejagam_volunteers", JSON.stringify(existing));

    setSubmitted(true);
    showToast(
      lang === "gu"
        ? `સ્વયંસેવક નોંધણી સફળ થઈ, આભાર ${name}!`
        : `Volunteer registration successful, thank you ${name}!`,
      "success"
    );
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-gray-100 p-6 sm:p-8 relative">
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {lang === "gu" ? "સ્વયંસેવક નોંધણી સફળ!" : "Volunteer Registration Received!"}
            </h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {lang === "gu"
                ? "વેજાગામ ગ્રામ વિકાસમાં તમારી સેવા આપવા બદલ આભાર. અમારી ટીમ આગામી કેમ્પ અથવા પ્રોજેક્ટ માટે ટૂંક સમયમાં તમારો સંપર્ક કરશે."
                : "Thank you for pledging your skills to Vejagam. The village coordination team will contact you for the upcoming project schedule."}
            </p>
            <button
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
            <p className="text-xs text-gray-600 mb-6">
              {lang === "gu"
                ? "વેજાગામના વિકાસ પ્રોજેક્ટ્સમાં વિષય નિષ્ણાતોની ભૂમિકા નિર્ણાયક છે."
                : "Match your domain expertise with high-impact community tasks in Vejagam."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "પૂરું નામ" : "Full Name"} *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "gu" ? "દા.ત. ડૉ. નિલેશ પટેલ" : "e.g. Dr. Nilesh Patel"}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "મોબાઇલ નંબર (WhatsApp)" : "Phone / WhatsApp"} *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91-XXXXXXXXXX"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "તમારી કુશળતા / કાર્યક્ષેત્ર" : "Skill / Expertise Category"}
                </label>
                <div className="relative">
                  <Briefcase size={16} className="absolute left-3 top-3 text-gray-400" />
                  <select
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                  >
                    <option value="">
                      {lang === "gu" ? "— કેટેગરી પસંદ કરો —" : "— Select Domain —"}
                    </option>
                    {skillOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === "gu" ? opt.gu : opt.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "સમય ઉપલબ્ધતા" : "Availability"}
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-3 text-gray-400" />
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                  >
                    <option value="weekend">
                      {lang === "gu" ? "માત્ર શનિ-રવિ (Weekends)" : "Weekends Only"}
                    </option>
                    <option value="monthly">
                      {lang === "gu" ? "મહિને ૧ કે ૨ દિવસ (1-2 days/month)" : "1-2 days per month"}
                    </option>
                    <option value="remote">
                      {lang === "gu" ? "ઓનલાઇન / રિમોટ માર્ગદર્શન" : "Remote / Online Advisory"}
                    </option>
                    <option value="oncall">
                      {lang === "gu" ? "જરૂરિયાત મુજબ (On Call)" : "Project-based On Call"}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {lang === "gu" ? "વિશેષ નોંધ (વૈકલ્પિક)" : "Notes or Past Experience (Optional)"}
                </label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3 top-3 text-gray-400" />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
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
