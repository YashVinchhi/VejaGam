import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  Users,
  Award,
  Landmark,
} from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { TextToSpeechButton } from "../components/shared/TextToSpeechButton";
import { NextStepBanner } from "../components/shared/NextStepBanner";

interface ElderStory {
  id: string;
  name: { gu: string; en: string };
  age: number;
  role: { gu: string; en: string };
  title: { gu: string; en: string };
  summary: { gu: string; en: string };
  fullStory: { gu: string; en: string };
  duration: string;
  recordedDate: string;
  interviewer: string;
}

interface PersonProfile {
  id: string;
  name: { gu: string; en: string };
  category: "farmer" | "artisan" | "teacher" | "youth";
  role: { gu: string; en: string };
  bio: { gu: string; en: string };
  strength: { gu: string; en: string };
  credit: string;
}

interface HeritageSite {
  id: string;
  name: { gu: string; en: string };
  type: { gu: string; en: string };
  description: { gu: string; en: string };
  location: { gu: string; en: string };
}

const elderStories: ElderStory[] = [
  {
    id: "story-1",
    name: { gu: "દેવશીભાઈ પટેલ", en: "Devshibhai Patel" },
    age: 74,
    role: { gu: "વરિષ્ઠ ખેડૂત અને ગ્રામ વડીલ", en: "Senior Farmer & Village Elder" },
    title: {
      gu: "વેજાગામની સ્થાપના અને જૂની વાવની વાર્તા",
      en: "The Founding of Vejagam & The Historic Step-Well",
    },
    summary: {
      gu: "અમારા દાદાના સમયમાં જ્યારે અહીં પહેલી વાવ ખોદવામાં આવી ત્યારે સમગ્ર પંથકમાંથી લોકો આવ્યા હતા. વેજાગામ હંમેશા પરસ્પર સહકારથી આગળ વધ્યું છે.",
      en: "Back when our grandfathers dug the first community step-well, people gathered from across the taluka. Vejagam has always stood strong through communal unity.",
    },
    fullStory: {
      gu: "આ ગામનું નામ વેજા ભગત પરથી પડ્યું હોવાનું માનવામાં આવે છે. ૧૯૭૦ના દાયકામાં દુષ્કાળ વખતે પણ ગામના પરિવારોએ એકબીજાને અનાજ પૂરું પાડીને સાચવ્યા હતા. આજે જ્યારે અટલ સરોવર અને રિંગ રોડ નજીક આવ્યા છે, ત્યારે આપણી પરંપરા અને આધુનિક વિકાસ વચ્ચે સંતુલન રાખવું આપણી જવાબદારી છે.",
      en: "Legend holds that the village was named after Veja Bhagat. Even during the harsh droughts of the 1970s, households shared grain reserves to ensure no child slept hungry. As Atal Sarovar and the 2nd Ring Road connect us to Rajkot, balancing our living heritage with modern amenities is our community goal.",
    },
    duration: "3:45 min",
    recordedDate: "2026-11-04",
    interviewer: "કિરીટ સોરઠિયા (ડિજિટલ સાથી)",
  },
  {
    id: "story-2",
    name: { gu: "શાંતાબેન મકવાણા", en: "Shantaben Makwana" },
    age: 68,
    role: { gu: "પરંપરાગત ડેરી સંચાલક", en: "Traditional Dairy Veteran" },
    title: {
      gu: "ગાયો અને ગોવાળો: આપણી શ્વેત ક્રાંતિ",
      en: "Cattle & Keepers: Our Local White Revolution",
    },
    summary: {
      gu: "રોજ સવારે ૫ વાગ્યે ગામની ડેરી પર ભેગા થતા પશુપાલકો ગામની જીવાદોરી છે. દૂધ ઉત્પાદનમાં વેજાગામ ક્યારેય પાછળ રહ્યું નથી.",
      en: "Gathering at the village dairy cooperative at 5 AM every morning is the heartbeat of our village. Vejagam has never lagged in dairy excellence.",
    },
    fullStory: {
      gu: "અમે દેશી ગીર ગાયોનું જતન પેઢીઓથી કર્યું છે. ગામની બહેનો ડેરી કલેક્શન દ્વારા આર્થિક સ્વાવલંબન મેળવી રહી છે. અમારું સપનું છે કે ગામમાં પશુ ચિકિત્સા સહાય અને શુદ્ધ પીવાનું પાણી ઝડપથી મળે.",
      en: "We have nurtured indigenous Gir cows across generations. Village women have achieved financial independence through daily dairy collection. Our aspiration is quicker veterinary access and continuous pure drinking water right here in Vejagam.",
    },
    duration: "4:12 min",
    recordedDate: "2026-11-06",
    interviewer: "પ્રિયા વાઘેલા (ડિજિટલ સાથી)",
  },
];

const profiles: PersonProfile[] = [
  {
    id: "prof-1",
    name: { gu: "રમેશભાઈ સોરઠિયા", en: "Rameshbhai Sorathiya" },
    category: "farmer",
    role: { gu: "પ્રગતિશીલ કપાસ અને મગફળી ઉત્પાદક", en: "Progressive Cotton & Groundnut Farmer" },
    bio: {
      gu: "ઓર્ગેનિક ખાતર અને ટપક સિંચાઈ પદ્ધતિ અપનાવીને ઉત્પાદન વધાર્યું છે. ગામના અન્ય યુવાનોને પણ પ્રાકૃતિક ખેતી શીખવે છે.",
      en: "Adopted drip irrigation and organic composting to enhance crop yields. Actively mentors village youth in sustainable agriculture.",
    },
    strength: { gu: "જળ બચત અને પ્રાકૃતિક કૃષિ", en: "Water conservation & natural farming" },
    credit: "Illustrative community profile (Baseline survey demo, Nov 2026)",
  },
  {
    id: "prof-2",
    name: { gu: "ગીતાબેન રાઠોડ", en: "Gitaben Rathod" },
    category: "artisan",
    role: { gu: "હસ્તકળા અને ભરતકામ કલાકાર", en: "Traditional Embroidery Artisan" },
    bio: {
      gu: "કાઠિયાવાડી પરંપરાગત ભરતકામમાં ૨૦ વર્ષનો અનુભવ ધરાવે છે. ગામની ૧૫ દીકરીઓને ભરતકામ અને સીવણ તાલીમ આપી છે.",
      en: "Over 20 years of expertise in Kathiyawadi hand embroidery. Has trained 15 village daughters in textile crafts.",
    },
    strength: { gu: "સાંસ્કૃતિક વારસો અને મહિલા કૌશલ્ય", en: "Cultural preservation & women's skill development" },
    credit: "Illustrative artisan profile (Baseline sample, Nov 2026)",
  },
  {
    id: "prof-3",
    name: { gu: "ભાર્ગવભાઈ જોશી", en: "Bhargavbhai Joshi" },
    category: "teacher",
    role: { gu: "પ્રાથમિક શાળાના શિક્ષક", en: "Primary School Educator" },
    bio: {
      gu: "બાળકોને વિજ્ઞાન અને ગણિત ગમ્મત સાથે શીખવે છે. ગામમાં ડિજિટલ સાક્ષરતા ક્લાસ શરૂ કરવામાં મહત્વપૂર્ણ ભૂમિકા ભજવી છે.",
      en: "Teaches science and math using activity-based learning. Instrumental in introducing digital literacy tools for primary school children.",
    },
    strength: { gu: "શિક્ષણ અને ડિજિટલ સાક્ષરતા", en: "Interactive education & digital literacy" },
    credit: "Illustrative educator profile (Baseline sample, Nov 2026)",
  },
  {
    id: "prof-4",
    name: { gu: "પ્રિયા વાઘેલા", en: "Priya Vaghela" },
    category: "youth",
    role: { gu: "કોલેજ વિદ્યાર્થી અને ડિજિટલ સાથી", en: "College Student & Digital Sathi" },
    bio: {
      gu: "રાજકોટમાં કમ્પ્યુટર સાયન્સનો અભ્યાસ કરે છે. ગામના વડીલોને સરકારી પોર્ટલ અને સ્માર્ટફોન ઉપયોગમાં મદદ કરે છે.",
      en: "Pursuing computer science in Rajkot. Assists village elders in accessing government portals and online certificates.",
    },
    strength: { gu: "ટેકનોલોજી અને જનસેવા", en: "Civic tech and community service" },
    credit: "Illustrative youth profile (Baseline sample, Nov 2026)",
  },
];

const heritageSites: HeritageSite[] = [
  {
    id: "h-1",
    name: { gu: "શ્રી રામજી મંદિર", en: "Shree Ramji Mandir" },
    type: { gu: "ધાર્મિક અને સામુદાયિક કેન્દ્ર", en: "Spiritual & Community Center" },
    description: {
      gu: "ગામના મધ્યમાં આવેલું પ્રાચીન મંદિર જ્યાં રામનવમી અને જન્માષ્ટમીનો ઉત્સવ હર્ષોલ્લાસથી ઉજવાય છે.",
      en: "Centrally located historic temple where Ram Navami and Janmashtami community feasts take place.",
    },
    location: { gu: "ગામ ચોક, વેજાગામ", en: "Village Square, Vejagam" },
  },
  {
    id: "h-2",
    name: { gu: "જુની પંચાયત વાવ", en: "Historic Community Step-well" },
    type: { gu: "જળ વારસો", en: "Water Heritage" },
    description: {
      gu: "પરંપરાગત જળ સંગ્રહ પદ્ધતિનું ઐતિહાસિક પ્રતીક. હવે નવીનીકરણ માટે સૂચિત છે.",
      en: "A historical symbol of traditional rainwater harvesting and masonry, currently earmarked for conservation.",
    },
    location: { gu: "ઉત્તર સીમ, વેજાગામ", en: "Northern boundary, Vejagam" },
  },
  {
    id: "h-3",
    name: { gu: "પીપળેશ્વર મહાદેવ સ્થાનક", en: "Pipaleshwar Mahadev Shrine" },
    type: { gu: "પવિત્ર વૃક્ષ અને ઓટો", en: "Sacred Tree & Gathering Space" },
    description: {
      gu: "શતાબ્દી જૂના પીપળાના વૃક્ષ નીચે ગ્રામસભા અને વડીલોની બેઠક માટેનું પરંપરાગત સ્થળ.",
      en: "Century-old sacred peepal tree platform used for elder gatherings and Gram Sabha open talks.",
    },
    location: { gu: "પૂર્વ પ્રવેશ દ્વાર, વેજાગામ", en: "East Village Gate, Vejagam" },
  },
];

const festivalCalendar = [
  {
    name: { gu: "મકરસંક્રાંતિ (ઉત્તરાયણ)", en: "Makar Sankranti" },
    month: { gu: "જાન્યુઆરી", en: "January" },
    significance: { gu: "ગૌપૂજા અને અનાજ દાન", en: "Cattle reverence and community grain donation" },
  },
  {
    name: { gu: "હોળી-ધૂળેટી", en: "Holi & Dhuleti" },
    month: { gu: "માર્ચ", en: "March" },
    significance: { gu: "હોળી પ્રગટાવવી અને ઢોલ ઉત્સવ", en: "Communal bonfire and folk dhol celebrations" },
  },
  {
    name: { gu: "જન્માષ્ટમી મેળો", en: "Janmashtami Mela" },
    month: { gu: "ઓગસ્ટ", en: "August" },
    significance: { gu: "મંદિરે શણગાર, લોકમેળો અને ભજન", en: "Temple decorations, traditional fair and all-night bhajans" },
  },
  {
    name: { gu: "નવરાત્રી રાસોત્સવ", en: "Navratri Garba" },
    month: { gu: "ઓક્ટોબર", en: "October" },
    significance: { gu: "નવ રાત સુધી ચોકમાં પ્રાચીન ગરબા", en: "Nine nights of traditional village-square Garba" },
  },
];

export const StoriesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProfiles =
    selectedCategory === "all"
      ? profiles
      : profiles.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-12 px-4">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.stories") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            {t("stories.title")}
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto mt-2 leading-relaxed">
            {lang === "gu"
              ? "વેજાગામના લોકો, મૌખિક ઇતિહાસ, સંસ્કૃતિ અને ગ્રામીણ ગૌરવની વાર્તાઓ."
              : "Oral histories, living culture, crafts, and the resilient people of Vejagam."}
          </p>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Dignity Notice Banner */}
        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r-2xl flex items-start gap-3 shadow-xs">
          <Sparkles className="text-amber-700 shrink-0 mt-0.5" size={20} />
          <div>
            <h2 className="font-extrabold text-amber-950 text-xs sm:text-sm">
              {lang === "gu" ? "આપણો મુદ્રાલેખ: આદર અને સચ્ચાઈ" : "Guiding Principle: Dignity and Authenticity"}
            </h2>
            <p className="text-xs text-amber-900 mt-0.5 leading-relaxed">
              {t("stories.dignity")}
            </p>
          </div>
        </div>

        {/* ── 1. Elder Oral Histories with Visible Transcripts & Listen ── */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="text-orange-700" size={22} />
            <h2 className="text-2xl font-black text-slate-900">
              {t("stories.oralHistories")}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            {lang === "gu"
              ? "ગામના વડીલો પાસેથી મેળવેલી સ્મૃતિઓ — સાંભળો અથવા નીચે સંપૂર્ણ લખાણ વાંચો."
              : "Memories preserved directly from village elders — listen with speech audio or read the full transcripts."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {elderStories.map((story) => (
              <div
                key={story.id}
                className="bento-card p-6 flex flex-col justify-between border border-slate-200 bg-white"
              >
                <div>
                  {/* Elder Profile Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        {story.title[lang]}
                      </h3>
                      <p className="text-xs font-bold text-orange-800 mt-0.5">
                        {story.name[lang]}, {story.age} {lang === "gu" ? "વર્ષ" : "years"} • {story.role[lang]}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                      {story.duration}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 italic mb-4 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{story.summary[lang]}"
                  </p>

                  {/* Full Visible Transcript */}
                  <div className="space-y-2 mb-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      {lang === "gu" ? "સંપૂર્ણ મૌખિક લખાણ (ટ્રાન્સક્રિપ્ટ):" : "Full Audio Transcript:"}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {story.fullStory[lang]}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-600">
                    <span>{story.recordedDate}</span> • <span>{story.interviewer}</span>
                  </div>
                  <TextToSpeechButton text={story.fullStory[lang]} lang={lang} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 2. People of Vejagam (Farmers, Artisans, Teachers, Youth) ── */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Users className="text-orange-700" size={22} />
                <h2 className="text-2xl font-black text-slate-900">
                  {lang === "gu" ? "વેજાગામના લોકો" : "Faces of Vejagam"}
                </h2>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === "gu"
                  ? "ખેડૂતો, પશુપાલકો, કારીગરો અને યુવાનો જે ગામનું નિર્માણ કરી રહ્યા છે."
                  : "Everyday residents shaping agriculture, crafts, and education."}
              </p>
            </div>

            {/* Category Filter Chips */}
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label={lang === "gu" ? "પ્રોફાઇલ્સ ફિલ્ટર" : "Profiles filter"}
            >
              {["all", "farmer", "artisan", "teacher", "youth"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1 rounded-xl text-xs font-bold transition border ${
                    selectedCategory === cat
                      ? "bg-orange-700 text-white border-orange-800 shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {cat === "all"
                    ? lang === "gu" ? "બધા" : "All"
                    : cat === "farmer"
                    ? lang === "gu" ? "ખેડૂત" : "Farmers"
                    : cat === "artisan"
                    ? lang === "gu" ? "કારીગર" : "Artisans"
                    : cat === "teacher"
                    ? lang === "gu" ? "શિક્ષક" : "Teachers"
                    : lang === "gu" ? "યુવાન" : "Youth"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProfiles.map((p) => (
              <div
                key={p.id}
                className="bento-card p-5 flex flex-col justify-between border border-slate-200 bg-white"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-orange-700 flex items-center justify-center font-black font-serif text-xl mb-3">
                    {p.name[lang].charAt(0)}
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {p.name[lang]}
                  </h3>
                  <span className="text-xs font-bold text-orange-800 block mb-2">
                    {p.role[lang]}
                  </span>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-3">
                    {p.bio[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1 text-[11px]">
                  <p className="text-emerald-800 font-bold flex items-center gap-1">
                    <Award size={12} /> {p.strength[lang]}
                  </p>
                  <p className="text-slate-600 font-medium">{p.credit}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3. Cultural Heritage Sites & Festival Calendar ── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Heritage Sites */}
          <div className="bento-card p-6 border border-slate-200 bg-white">
            <div className="flex items-center gap-2 mb-4">
              <Landmark className="text-orange-700" size={20} />
              <h3 className="text-lg font-black text-slate-900">
                {lang === "gu" ? "ગામનો ઐતિહાસિક વારસો" : "Living Heritage Sites"}
              </h3>
            </div>
            <div className="space-y-3">
              {heritageSites.map((h) => (
                <div key={h.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-extrabold text-slate-900">{h.name[lang]}</h4>
                    <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
                      {h.type[lang]}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-1.5">{h.description[lang]}</p>
                  <p className="text-slate-500 font-medium flex items-center gap-1 text-[11px]">
                    <MapPin size={11} className="text-orange-600" /> {h.location[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Festival Calendar */}
          <div id="festivals" className="bento-card p-6 border border-slate-200 bg-white">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="text-orange-700" size={20} />
              <h3 className="text-lg font-black text-slate-900">
                {lang === "gu" ? "સાંસ્કૃતિક ઉત્સવ કેલેન્ડર" : "Village Festival Calendar"}
              </h3>
            </div>
            <div className="space-y-3">
              {festivalCalendar.map((f, i) => (
                <div key={i} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-extrabold text-slate-900">{f.name[lang]}</h4>
                    <p className="text-slate-600 text-[11px] mt-0.5">{f.significance[lang]}</p>
                  </div>
                  <span className="text-xs font-bold text-orange-800 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200 shrink-0">
                    {f.month[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "વેજાગામના વિકાસ કાર્યો અને સમુદાયને સહયોગ આપવો છે?"
              : "Inspired to support Vejagam's heritage & future?"
          }
          subtitle={
            lang === "gu"
              ? "ગામના શિક્ષણ, જળ સંરક્ષણ કે આરોગ્ય પ્રોજેક્ટ્સમાં સ્વયંસેવક અથવા દાતા તરીકે જોડાઓ."
              : "Partner with our community on school modernization, water recharge, or youth digital literacy."
          }
          primaryAction={{
            label: lang === "gu" ? "વેજાગામને સહાય કરો" : "Support Our Projects",
            to: "/help",
          }}
          secondaryAction={{
            label: lang === "gu" ? "ગામનો પરિચય અને આંકડા" : "Explore Village Profile",
            to: "/village",
          }}
        />
      </div>
    </div>
  );
};
