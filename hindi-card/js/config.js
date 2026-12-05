/* =====================================================================
   निमंत्रण की सारी जानकारी इसी फ़ाइल में है।
   EDIT THIS FILE to change text, dates, links, pictures and music.

   Rules:
   - Change only the text inside "quotes". Keep the quotes and commas.
   - File names are case-sensitive once the site is online.
   - The WhatsApp link preview is NOT read from here. Edit the
     "WHATSAPP PREVIEW" block at the top of index.html for that.
   ===================================================================== */

window.WEDDING = {

  /* Link used by the Share button. Leave "" to use the page's own address. */
  siteUrl: "https://akankshaanmolkishaadi.vercel.app",

  couple: {
    bride: {
      name: "आकांक्षा",
      relation: "सुपुत्री",
      parents: "श्रीमती रीता जी एवं श्री विजय जी"
    },
    groom: {
      name: "अनमोल",
      relation: "सुपुत्र",
      parents: "श्रीमती सुषमा जी एवं श्री मदन मोहन जी"
    },
    connector: "संग",
    monogram: ["आ", "अ"]
  },

  /* Full wedding date (read aloud by screen readers after the hearts open). */
  weddingDateLabel: "शुक्रवार, 15 जनवरी 2027",
  /* Date range shown above the celebrations and in the footer. */
  dateRangeLabel: "11 – 15 जनवरी 2027",

  nav: [
    { id: "home",         label: "मुख्य पृष्ठ" },
    { id: "welcome",      label: "स्वागत" },
    { id: "date",         label: "शुभ तिथि" },
    { id: "countdown",    label: "उलटी गिनती" },
    { id: "celebrations", label: "हमारे उत्सव" },
    { id: "hashtag",      label: "हैशटैग" },
    { id: "contact",      label: "दर्शनाभिलाषी" }
  ],

  text: {
    intro: {
      hint: "निमंत्रण खोलने के लिए टैप करें",
      open: "निमंत्रण खोलें"
    },
    home: {
      om: "॥ ओ३म् ॥",
      gayatri: "॥ ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥",
      subtitle: "विवाह समारोह निमंत्रण",
      scroll: "नीचे स्क्रॉल करें"
    },
    welcome: {
      invocation: "॥ श्री गणेशाय नमः ॥",
      /* \n starts a new line */
      shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
      eyebrow: "स्वागत",
      title: "आपका हार्दिक स्वागत है",
      message: "परमपिता परमेश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से हमारे परिवार में विवाह का शुभ अवसर आया है। आप सपरिवार पधारकर नवयुगल को अपना स्नेह और आशीर्वाद प्रदान करें।",
      blessing: "आपका स्नेह और आशीर्वाद ही हमारा सबसे बड़ा उपहार है।",
      signoff: "— माता-पिता एवं समस्त सिंघल परिवार"
    },
    date: {
      title: "याद रखने लायक एक तारीख़",
      instruction: "शुभ तिथि जानने के लिए इन ❤️❤️❤️ को स्क्रैच करें",
      closing: "दो परिवारों के पावन मिलन एवं दो हृदयों के अटूट बंधन के इस शुभ अवसर पर आप सभी का हार्दिक स्वागत है।",
      /* {label} is replaced by दिन / महीना / वर्ष */
      scratchAria: "{label} देखने के लिए स्क्रैच करें, या Enter दबाएँ",
      revealed: "शुभ तिथि:"
    },
    countdown: {
      eyebrow: "हर पल का इंतज़ार",
      title: "उलटी गिनती",
      units: { days: "दिन", hours: "घंटे", minutes: "मिनट", seconds: "सेकंड" },
      /* {date} is replaced by countdown.label below */
      caption: "{date} तक (भारतीय मानक समय)",
      reached: "शुभ घड़ी आ गई है!",
      after: "आपके स्नेह और आशीर्वाद के लिए हार्दिक धन्यवाद।"
    },
    celebrations: {
      title: "हमारे उत्सव",
      intro: "हर उत्सव को अपने कैलेंडर में जोड़ें, ताकि तारीख़ याद रहे।",
      dateLabel: "दिनांक",
      timeLabel: "समय",
      venueLabel: "स्थान",
      maps: "लोकेशन देखें",
      calendar: "कैलेंडर में जोड़ें",
      calendarTitleSuffix: "आकांक्षा संग अनमोल"
    },
    hashtag: {
      title: "हमारा हैशटैग",
      instruction: "कॉपी करने के लिए टैप करें और इसे अपनी सभी पोस्ट में इस्तेमाल करें!",
      copied: "हैशटैग कॉपी हो गया!",
      copyFailed: "कॉपी नहीं हो सका। हैशटैग को दबाकर रखें और कॉपी करें।"
    },
    family: {
      title: "दर्शनाभिलाषी",
      message: "आपका स्नेह, आशीर्वाद और गरिमामयी उपस्थिति इस पावन उत्सव की शोभा बढ़ाएगी।",
      /* ⁠ is invisible: it stops पलक-पाँवड़े splitting across two lines */
      tagline: "सपरिवार पधारें · पलक-⁠पाँवड़े बिछाए आपकी प्रतीक्षा में",
      signoff: "— समस्त सिंघल परिवार",
      madeWith: "स्नेह सहित ❤️"
    },
    ui: {
      menu: "मेन्यू",
      share: "निमंत्रण साझा करें",
      musicOn: "संगीत बंद करें",
      musicOff: "संगीत चलाएँ",
      shareTitle: "आकांक्षा संग अनमोल | विवाह निमंत्रण",
      shareText: "॥ श्री गणेशाय नमः ॥\nआकांक्षा संग अनमोल के विवाह समारोह में आप सपरिवार सादर आमंत्रित हैं। निमंत्रण देखें:"
    }
  },

  reveal: {
    thresholdPct: 50,  /* how much of a heart must be scratched before it opens */
    hearts: [
      { label: "दिन",    value: "15" },
      { label: "महीना", value: "जन॰" },
      { label: "वर्ष",    value: "2027" }
    ]
  },

  countdown: {
    /* To count down to 11 January instead, change BOTH lines below.
       +05:30 means Indian Standard Time. Keep it. */
    target: "2027-01-15T00:00:00+05:30",
    label: "15 जनवरी 2027",
    /* From this moment the thank-you message is shown. */
    thankYouAfter: "2027-01-16T06:00:00+05:30"
  },

  /* dateLabel / timeLabel are what guests read.
     start / end are only used for the "Add to Google Calendar" button.
     mapsUrl: paste a Google Maps share link. Leave "" to hide the button. */
  events: [
    {
      id: "ganesh",
      name: "गणेश पूजन",
      dateLabel: "सोमवार, 11 जनवरी 2027",
      timeLabel: "सुबह 11:00 बजे",
      note: "",
      venue: "निज निवास",
      line: "विघ्नहर्ता के पूजन से सजेगा खुशियों का पहला दिन—कृपया पधारकर इस मंगल शुरुआत में हमारे साथ शामिल हों।",
      image: "assets/images/ganesh-pujan.webp",
      mapsUrl: "",
      start: "2027-01-11T11:00:00+05:30",
      end:   "2027-01-11T13:00:00+05:30"
    },
    {
      id: "mata",
      name: "माता पूजन",
      dateLabel: "मंगलवार, 12 जनवरी 2027",
      timeLabel: "प्रातः 10:00 बजे",
      note: "",
      venue: "निज निवास",
      line: "ढोल की थाप पर नाचते-गाते, झूमते हुए मंदिर प्रस्थान एवं माता रानी के पावन पूजन में आपका स्नेहिल स्वागत है।",
      image: "assets/images/mata-pujan.webp",
      mapsUrl: "",
      start: "2027-01-12T10:00:00+05:30",
      end:   "2027-01-12T12:00:00+05:30"
    },
    {
      id: "bhaat",
      name: "भात",
      dateLabel: "बुधवार, 13 जनवरी 2027",
      timeLabel: "प्रातः 10:00 से 11:00 बजे",
      note: "",
      venue: "परिणय वाटिका, शिवपुरी",
      line: "ननिहाल के स्नेह, आशीर्वाद और अपनों के स्वागत से सजा मंगल भात समारोह—आइए, इस आत्मीय परंपरा का हिस्सा बनें।",
      image: "assets/images/bhaat.webp",
      /* To show a video instead: put the file in assets/videos/ and write
         "assets/videos/bhaat.mp4" here. The picture above is then its cover. */
      video: "",
      mapsUrl: "https://maps.app.goo.gl/t5NocLssvfsz2ocWA",
      start: "2027-01-13T10:00:00+05:30",
      end:   "2027-01-13T11:00:00+05:30"
    },
    {
      id: "haldi",
      name: "रंग-ए-हल्दी एवं स्वरुचिभोज",
      dateLabel: "बुधवार, 13 जनवरी 2027",
      timeLabel: "दोपहर 1:00 से सायं 5:00 बजे",
      note: "",
      venue: "परिणय वाटिका, शिवपुरी",
      line: "सुनहरी हल्दी, संगीत और उल्लास—रंगों, खेल, नृत्य और स्वादिष्ट भोजन से सजे इस उत्सव में पधारकर खुशियों में रंग भरें।",
      image: "assets/images/haldi-carnival.webp",
      mapsUrl: "https://maps.app.goo.gl/t5NocLssvfsz2ocWA",
      start: "2027-01-13T13:00:00+05:30",
      end:   "2027-01-13T17:00:00+05:30"
    },
    {
      id: "reception",
      name: "रिसेप्शन",
      dateLabel: "शुक्रवार, 15 जनवरी 2027",
      timeLabel: "शाम 7:00 बजे से",
      note: "",
      venue: "लावण्या ग्रैंड, मायापुरी, दिल्ली",
      line: "वरमाला के जादुई पल, भव्य स्वागत और स्वादिष्ट व्यंजनों के संग—आइए, इस सुहानी शाम को अपनी मौजूदगी से और भी ख़ास बनाएँ।",
      image: "assets/images/reception.webp",
      mapsUrl: "https://maps.app.goo.gl/k55Up7zQyg3hoPii6?g_st=ac",
      start: "2027-01-15T19:00:00+05:30",
      end:   "2027-01-15T23:00:00+05:30"
    },
    {
      id: "phere",
      name: "फेरे (शुभ विवाह)",
      dateLabel: "शुक्रवार, 15 जनवरी 2027",
      timeLabel: "रात 12:00 बजे से",
      note: "(रिसेप्शन के पश्चात)",
      venue: "लावण्या ग्रैंड, मायापुरी, दिल्ली",
      line: "वैदिक मंत्रोच्चार एवं पावन सात फेरों के साथ दो हृदयों के अटूट बंधन की इस मंगल वेला में आपका आशीर्वाद सादर अपेक्षित है।",
      image: "assets/images/phere.webp",
      mapsUrl: "https://maps.app.goo.gl/k55Up7zQyg3hoPii6?g_st=ac",
      /* Midnight after the reception. 11:59 PM keeps the entry on 15 January. */
      start: "2027-01-15T23:59:00+05:30",
      end:   "2027-01-16T03:00:00+05:30"
    }
  ],

  hashtags: ["#AkankshaWedsAnmol", "#आकांक्षासंगअनमोल"],

  music:   { enabled: true, src: "audio/Mangal-Rang-Ramayana.mp3", volume: 0.6 },
  effects: { petals: true }
};
