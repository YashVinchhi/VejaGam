import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Volume2,
  VolumeX,
  Heart,
  Calendar,
  MapPin,
  Sparkles,
  Award,
  BookOpen,
} from "lucide-react";

interface ElderStory {
  id: string;
  name: { gu: string; en: string };
  age: number;
  role: { gu: string; en: string };
  title: { gu: string; en: string };
  summary: { gu: string; en: string };
  fullStory: { gu: string; en: string };
  duration: string;
}

interface PersonProfile {
  id: string;
  name: { gu: string; en: string };
  category: "farmer" | "dairy" | "artisan" | "teacher" | "youth";
  role: { gu: string; en: string };
  bio: { gu: string; en: string };
  strength: { gu: string; en: string };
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
      gu: "વેજાગામની સ્થાપના અને જૂની નહેરોની વાર્તા",
      en: "The Founding of Vejagam & The Old Canal Ways",
    },
    summary: {
      gu: "અમારા દાદાના સમયમાં જ્યારે અહીં પહેલી વાવ ખોદવામાં આવી ત્યારે સમગ્ર પંથકમાંથી લોકો આવ્યા હતા. વેજાગામ હંમેશા પરસ્પર સહકારથી આગળ વધ્યું છે.",
      en: "Back when our grandfathers dug the first community step-well, people gathered from across the taluka. Vejagam has always stood strong through communal unity.",
    },
    fullStory: {
      gu: "આ ગામનું નામ વેજા ભગત પરથી પડ્યું હોવાનું માનવામાં આવે છે. ૧૯૭૦ના દાયકામાં દુષ્કાળ વખતે પણ ગામના પરિવારોએ એકબીજાને અનાજ પૂરું પાડીને સાચવ્યા હતા. આજે જ્યારે અટલ સરોવર અને રિંગ રોડ નજીક આવ્યા છે, ત્યારે આપણી પરંપરા અને વિકાસ વચ્ચે સંતુલન રાખવું જરૂરી છે.",
      en: "Legend holds that the village was named after Veja Bhagat. Even during the harsh droughts of the 1970s, households shared grain reserves to ensure no child slept hungry. As Atal Sarovar and the 2nd Ring Road connect us to Rajkot, holding onto our heritage while welcoming modern infrastructure is our community's goal.",
    },
    duration: "3:45",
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
      gu: "અમે દેશી ગીર ગાયોનું જતન પેઢીઓથી કર્યું છે. ગામની બહેનો ડેરી કલેક્શન દ્વારા આર્થિક સ્વાવલંબન મેળવી રહી છે. અમારું સપનું છે કે ગામમાં પશુ ચિકિત્સા સહાય વધુ ઝડપી બને.",
      en: "We have nurtured Gir cows across generations. Village women have achieved financial independence through daily dairy collection. Our aspiration is quicker veterinary access right here in Vejagam.",
    },
    duration: "4:12",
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
  },
];

const heritageSites: HeritageSite[] = [
  {
    id: "h-1",
    name: { gu: "શ્રી રામજી મંદિર", en: "Shree Ramji Mandir" },
    type: { gu: "ધાર્મિક અને સાંસ્કૃતિક કેન્દ્ર", en: "Spiritual & Community Center" },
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
  const lang = i18n.language === "gu" ? "gu" : "en";
  const [playingStoryId, setPlayingStoryId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProfiles =
    selectedCategory === "all"
      ? profiles
      : profiles.filter((p) => p.category === selectedCategory);

  const toggleAudio = (id: string) => {
    if (playingStoryId === id) {
      setPlayingStoryId(null);
    } else {
      setPlayingStoryId(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          {t("stories.title")}
        </h1>
        <p className="text-gray-600 max-w-2xl">
          {lang === "gu"
            ? "વેજાગામના લોકો, સંસ્કૃતિ, પરંપરા અને ગૌરવપૂર્ણ વાર્તાઓ"
            : "The people, culture, resilience and heritage that define Vejagam"}
        </p>
      </div>

      {/* Dignity Notice Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl mb-10 flex items-start gap-3 shadow-sm">
        <Sparkles className="text-amber-600 shrink-0 mt-0.5" size={20} />
        <div>
          <h3 className="font-semibold text-amber-900 text-sm">
            {lang === "gu" ? "આપણો મુદ્રાલેખ" : "Guiding Principle"}
          </h3>
          <p className="text-sm text-amber-800 mt-0.5">
            {t("stories.dignity")}
          </p>
        </div>
      </div>

      {/* Oral Histories Section */}
      <section className="mb-14">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="text-primary-700" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">
            {t("stories.oralHistories")}
          </h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          {t("stories.oralHistoriesDesc")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {elderStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {story.title[lang]}
                    </h3>
                    <p className="text-xs text-primary-700 font-semibold mt-1">
                      {story.name[lang]} ({story.age} {lang === "gu" ? "વર્ષ" : "yrs"}) • {story.role[lang]}
                    </p>
                  </div>
                  <span className="text-xs bg-primary-100 text-primary-800 font-medium px-2.5 py-1 rounded-full shrink-0">
                    {story.duration}
                  </span>
                </div>

                <p className="text-sm text-gray-700 mb-4 italic bg-gray-50 p-3 rounded-xl border border-gray-100">
                  "{story.summary[lang]}"
                </p>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {story.fullStory[lang]}
                </p>
              </div>

              {/* Audio player simulator */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => toggleAudio(story.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    playingStoryId === story.id
                      ? "bg-ux4g-navy-900 text-white shadow-sm"
                      : "bg-slate-100 text-gray-700 hover:bg-slate-200"
                  }`}
                >
                  {playingStoryId === story.id ? (
                    <>
                      <VolumeX size={15} />
                      {lang === "gu" ? "અવાજ બંધ કરો" : "Stop Audio"}
                    </>
                  ) : (
                    <>
                      <Volume2 size={15} />
                      {lang === "gu" ? "વાર્તા સાંભળો (ગુજરાતી)" : "Listen Story (Gujarati)"}
                    </>
                  )}
                </button>

                {playingStoryId === story.id && (
                  <div className="flex items-center gap-1 h-5 px-3 py-1 bg-ux4g-navy-50 rounded-lg">
                    <span className="w-1 bg-ux4g-navy-900 rounded-full wave-bar-1" />
                    <span className="w-1 bg-ux4g-navy-900 rounded-full wave-bar-2" />
                    <span className="w-1 bg-ux4g-navy-900 rounded-full wave-bar-3" />
                    <span className="w-1 bg-ux4g-navy-900 rounded-full wave-bar-4" />
                    <span className="text-[11px] font-mono font-bold text-ux4g-navy-900 ml-1.5">
                      Playing audio...
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Profiles Section */}
      <section className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Award className="text-primary-700" size={24} />
              <h2 className="text-2xl font-bold text-gray-900">
                {t("stories.profiles")}
              </h2>
            </div>
            <p className="text-sm text-gray-500">
              {t("stories.profilesDesc")}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: lang === "gu" ? "બધા" : "All" },
              { id: "farmer", label: lang === "gu" ? "ખેડૂતો" : "Farmers" },
              { id: "artisan", label: lang === "gu" ? "કારીગરો" : "Artisans" },
              { id: "teacher", label: lang === "gu" ? "શિક્ષકો" : "Teachers" },
              { id: "youth", label: lang === "gu" ? "યુવાધન" : "Youth" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-primary-800 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProfiles.map((person) => (
            <div
              key={person.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-full bg-primary-100 text-primary-800 font-bold text-xl flex items-center justify-center mb-4">
                  {person.name[lang].charAt(0)}
                </div>
                <h3 className="text-base font-bold text-gray-900">
                  {person.name[lang]}
                </h3>
                <p className="text-xs text-primary-700 font-semibold mb-3">
                  {person.role[lang]}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {person.bio[lang]}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center gap-1 text-xs text-gray-500 font-medium">
                <Heart size={14} className="text-rose-500 shrink-0" />
                <span>{person.strength[lang]}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Heritage & Festival Calendar Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Heritage Sites */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="text-primary-700" size={22} />
            <h2 className="text-xl font-bold text-gray-900">
              {t("stories.heritageMap")}
            </h2>
          </div>
          <p className="text-xs text-gray-500 mb-6">
            {t("stories.heritageMapDesc")}
          </p>

          <div className="space-y-4">
            {heritageSites.map((site) => (
              <div
                key={site.id}
                className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors"
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm text-gray-900">
                    {site.name[lang]}
                  </h4>
                  <span className="text-[11px] bg-primary-50 text-primary-700 font-medium px-2 py-0.5 rounded">
                    {site.type[lang]}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  {site.description[lang]}
                </p>
                <p className="text-[11px] text-gray-400 flex items-center gap-1">
                  <MapPin size={12} />
                  {site.location[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Festival Calendar */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="text-primary-700" size={22} />
            <h2 className="text-xl font-bold text-gray-900">
              {lang === "gu" ? "ગામ કેલેન્ડર અને તહેવારો" : "Village Festival Calendar"}
            </h2>
          </div>
          <p className="text-xs text-gray-500 mb-6">
            {lang === "gu"
              ? "વેજાગામમાં વર્ષ દરમિયાન ઉજવાતા મુખ્ય ઉત્સવો"
              : "Key community celebrations hosted throughout the year"}
          </p>

          <div className="space-y-4">
            {festivalCalendar.map((fest, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="w-16 text-center shrink-0">
                  <span className="block text-xs font-bold text-primary-800 uppercase">
                    {fest.month[lang]}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-primary-700 text-white text-xs font-bold flex items-center justify-center mx-auto mt-1">
                    {idx + 1}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">
                    {fest.name[lang]}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {fest.significance[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
