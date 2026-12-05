/* =====================================================================
   Content for the ENGLISH (Delhi guests) invitation.
   The Hindi invitation is a separate site in the hindi-card folder.

   Rules:
   - Change only the text inside "quotes". Keep the quotes and commas.
   - The WhatsApp preview is NOT read from here. Edit the
     "WHATSAPP PREVIEW" block at the top of index.html for that.
   ===================================================================== */

window.WEDDING = {

  /* Link used by the Share button. Leave "" to use the page's own address. */
  siteUrl: "https://akanksha-weds-anmol.vercel.app",

  couple: {
    bride: {
      name: "Dr. Akanksha",
      relation: "Daughter of",
      /* \u00A0 is a space that cannot break across lines, so each name stays together */
      parents: "Mrs.\u00A0Rita\u00A0Singhal &\u00A0Mr.\u00A0Vijay\u00A0Singhal"
    },
    groom: {
      name: "Anmol",
      relation: "Son of",
      parents: "Mrs.\u00A0Sushma\u00A0Piplani &\u00A0Mr.\u00A0Madan\u00A0Mohan\u00A0Piplani"
    },
    connector: "weds",
    monogram: ["A", "A"]
  },

  /* Read aloud by screen readers after the hearts are scratched. */
  weddingDateLabel: "Friday, 15th January 2027",

  nav: [
    { id: "home",         label: "Home" },
    { id: "welcome",      label: "Welcome" },
    { id: "date",         label: "Save the Date" },
    { id: "countdown",    label: "Countdown" },
    { id: "celebrations", label: "Celebrations" },
    { id: "hashtag",      label: "Hashtag" }
  ],

  text: {
    intro: {
      hint: "Tap to open your invitation",
      open: "Open the invitation"
    },
    home: {
      om: "॥ ओ३म् ॥",
      gayatri: "॥ ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥",
      subtitle: "Wedding Invitation",
      scroll: "Scroll"
    },
    welcome: {
      invocation: "॥ श्री गणेशाय नमः ॥",
      /* \n starts a new line */
      shloka: "Vakratunda Mahakaya Suryakoti Samaprabha |\nNirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||",
      title: "Welcome",
      message: "With gratitude and joy, we invite you to be part of Dr. Akanksha & Anmol’s wedding celebration. Gather with us for an evening of grace, tradition, and togetherness as their new journey begins."
    },
    date: {
      title: "A Date to Remember",
      instruction: "Scratch the hearts to reveal the date",
      closing: "Mark your calendar and come celebrate this special day with us.",
      /* {label} is replaced by Day / Month / Year */
      scratchAria: "Scratch to reveal the {label}, or press Enter",
      revealed: "The date is"
    },
    countdown: {
      eyebrow: "Countdown",
      title: "Counting Down to the Big Day",
      units: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
      /* {date} is replaced by countdown.label below */
      caption: "Until the reception begins: {date}",
      reached: "The celebration has begun!",
      after: "Thank you for celebrating with us."
    },
    celebrations: {
      title: "The Celebrations",
      intro: "Save the celebration to your calendar so you don't miss a moment.",
      dateLabel: "Date",
      timeLabel: "Time",
      venueLabel: "Venue",
      maps: "View Location",
      calendar: "Add to Calendar",
      calendarTitleSuffix: "Dr. Akanksha & Anmol"
    },
    hashtag: {
      title: "Our Wedding Hashtag",
      instruction: "Tap to copy and tag us in all your favorite moments!",
      copied: "Hashtag copied!",
      copyFailed: "Could not copy. Press and hold the hashtag to copy it."
    },
    family: {
      title: "With Gratitude",
      message: "Thank you for being part of our story. Your presence will make this evening truly unforgettable.",
      signoff: "— With love, The Singhal Family"
    },
    ui: {
      menu: "Menu",
      share: "Share the invitation",
      musicOn: "Turn music off",
      musicOff: "Play music",
      shareTitle: "Wedding Invitation — Dr. Akanksha & Anmol",
      shareText: "You are warmly invited to the wedding of Dr. Akanksha & Anmol on 15th January 2027 in New Delhi. View the invitation:"
    }
  },

  reveal: {
    thresholdPct: 50,  /* how much of a heart must be scratched before it opens */
    hearts: [
      { label: "Day",   value: "15" },
      { label: "Month", value: "Jan" },
      { label: "Year",  value: "2027" }
    ]
  },

  countdown: {
    /* 7:00 PM IST on 15 January 2027 (the reception). +05:30 means Indian
       Standard Time. Keep it. */
    target: "2027-01-15T19:00:00+05:30",
    label: "15 January 2027, 7:00 PM IST",
    /* From this moment the thank-you message is shown. */
    thankYouAfter: "2027-01-16T06:00:00+05:30"
  },

  /* dateLabel / timeLabel are what guests read.
     start / end are only used for the "Add to Calendar" button.
     mapsUrl: paste a Google Maps share link. Leave "" to hide the button. */
  events: [
    {
      id: "reception",
      name: "Reception & Varmala",
      dateLabel: "15th January 2027",
      timeLabel: "7:00 PM onwards",
      note: "",
      venue: "Lavanya Grand, Mayapuri, New Delhi",
      line: "Join us for an evening of music, dinner, and warm company as Akanksha and Anmol exchange garlands.",
      image: "assets/images/reception.webp",
      mapsUrl: "https://maps.app.goo.gl/k55Up7zQyg3hoPii6?g_st=ac",
      start: "2027-01-15T19:00:00+05:30",
      end:   "2027-01-15T23:00:00+05:30"
    },
    {
      id: "phere",
      name: "Phere",
      dateLabel: "15th January 2027",
      timeLabel: "12:00 AM onwards",
      note: "(after the reception)",
      venue: "Lavanya Grand, Mayapuri, New Delhi",
      line: "Witness the sacred seven vows around the holy fire as Akanksha and Anmol embark on their lifelong journey together.",
      image: "assets/images/phere.webp",
      mapsUrl: "https://maps.app.goo.gl/k55Up7zQyg3hoPii6?g_st=ac",
      /* Midnight after the reception. 11:59 PM keeps the entry on 15 January. */
      start: "2027-01-15T23:59:00+05:30",
      end:   "2027-01-16T03:00:00+05:30"
    }
  ],

  hashtags: ["#AkankshaWedsAnmol"],

  music:   { enabled: true, src: "audio/Mangal-Rang-Ramayana.mp3", volume: 0.6 },
  effects: { petals: true }
};
