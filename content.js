/*
  CONTENT DATA FILE
  ==================
  This is the ONLY file you need to edit to add your real content.
  Everything else (site, search, language switching) reads from here.

  HOW TO ADD AN ENTRY
  --------------------
  Copy one of the sample objects below, give it a unique "id", fill in the
  Sanskrit root text and the commentary in as many of the 6 languages as
  you have ready (leave a language blank/empty string if not translated yet
  — the site will show "Not yet translated" for that language).

  LANGUAGE CODES USED THROUGHOUT THE SITE
  ----------------------------------------
  en = English   te = Telugu   hi = Hindi
  sa = Sanskrit  kn = Kannada  ta = Tamil
*/

const SITE_DATA = {

  works: [
    { id: "grihya", title: { en: "Āpastamba Gṛhya Sūtra", sa: "आपस्तम्बगृह्यसूत्रम्", te: "ఆపస్తంబ గృహ్యసూత్రం", hi: "आपस्तम्ब गृह्यसूत्र", kn: "ಆಪಸ್ತಂಬ ಗೃಹ್ಯಸೂತ್ರ", ta: "ஆபஸ்தம்ப கிரு்ஹ்யசூத்திரம்" } },
    { id: "dharma",  title: { en: "Āpastamba Dharma Sūtra",  sa: "आपस्तम्बधर्मसूत्रम्",  te: "ఆపస్తంబ ధర్మసూత్రం",  hi: "आपस्तम्ब धर्मसूत्र",  kn: "ಆಪಸ್ತಂಬ ಧರ್ಮಸೂತ್ರ",  ta: "ஆபஸ்தம்ப தர்மசூத்திரம்" } }
  ],

  // Each entry is one sutra (or a small group of sutras) with its
  // traditional reference and commentary in each language.
  entries: [
    {
      id: "grihya-1-1-1",
      work: "grihya",
      prashna: 1, patala: 1, khanda: 1,
      ref: "1.1.1",
      title: { en: "Sample entry — replace with real title", sa: "नमूना शीर्षकम्", te: "నమూనా శీర్షిక", hi: "नमूना शीर्षक", kn: "ಮಾದರಿ ಶೀರ್ಷಿಕೆ", ta: "மாதிரி தலைப்பு" },
      sanskrit_text: "[ मूलपाठः अत्र योजनीयः — insert the Sanskrit root text of this sutra here ]",
      commentary: {
        en: "Sample placeholder — replace with your English commentary for this sutra.",
        te: "నమూనా — ఈ సూత్రానికి మీ తెలుగు వ్యాఖ్యానాన్ని ఇక్కడ చేర్చండి.",
        hi: "नमूना — इस सूत्र की अपनी हिंदी टीका यहाँ जोड़ें।",
        sa: "नमूनापाठः — अस्य सूत्रस्य संस्कृतव्याख्यां अत्र योजयन्तु।",
        kn: "ಮಾದರಿ — ಈ ಸೂತ್ರದ ಕನ್ನಡ ವ್ಯಾಖ್ಯಾನವನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ.",
        ta: "மாதிரி — இந்த சூத்திரத்திற்கான தமிழ் விளக்கவுரையை இங்கே சேர்க்கவும்."
      }
    },
    {
      id: "grihya-1-1-2",
      work: "grihya",
      prashna: 1, patala: 1, khanda: 2,
      ref: "1.1.2",
      title: { en: "Sample entry two", sa: "नमूना शीर्षकम् २", te: "నమూనా శీర్షిక 2", hi: "नमूना शीर्षक 2", kn: "ಮಾದರಿ ಶೀರ್ಷಿಕೆ 2", ta: "மாதிரி தலைப்பு 2" },
      sanskrit_text: "[ मूलपाठः अत्र योजनीयः ]",
      commentary: {
        en: "",
        te: "",
        hi: "",
        sa: "",
        kn: "",
        ta: ""
      }
    },
    {
      id: "dharma-1-1-1",
      work: "dharma",
      prashna: 1, patala: 1, khanda: 1,
      ref: "1.1.1",
      title: { en: "Sample Dharma Sūtra entry", sa: "नमूना धर्मसूत्रशीर्षकम्", te: "నమూనా ధర్మసూత్ర శీర్షిక", hi: "नमूना धर्मसूत्र शीर्षक", kn: "ಮಾದರಿ ಧರ್ಮಸೂತ್ರ ಶೀರ್ಷಿಕೆ", ta: "மாதிரி தர்மசூத்திர தலைப்பு" },
      sanskrit_text: "[ मूलपाठः अत्र योजनीयः ]",
      commentary: {
        en: "Sample placeholder — replace with your English commentary for this sutra.",
        te: "",
        hi: "",
        sa: "",
        kn: "",
        ta: ""
      }
    }
  ]
};
