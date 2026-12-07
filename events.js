/* =========================================================
   Missoula Folklore Society: event list
   ---------------------------------------------------------
   This one list feeds the homepage ("Next dance" + upcoming)
   and the Calendar page. Past events hide automatically.

   Each event:
     type:      "contra" | "english" | "swing" | "class" | "special"
     title:     shown as the heading
     start/end: "YYYY-MM-DDTHH:MM" (Missoula time)
     venue:     a key from VENUES below
     caller, music, notes, link, linkLabel, volunteer: optional
   ========================================================= */

/* =========================================================
   SPOTLIGHT: one special highlight on the homepage
   ---------------------------------------------------------
   Shown below "Upcoming dances", so dance times always come
   first. Only the first item whose dates include today is
   shown; it hides itself after `until`. Leave the list empty
   to show nothing.

     title:   short headline
     text:    one or two sentences
     video:   a YouTube ID (the part after "v=" or "youtu.be/")
     image:   OR a picture instead, e.g. "assets/img/photos/photo-01.jpg"
     link / linkLabel: optional button
     from / until: "YYYY-MM-DD" (until = last day shown)
   ========================================================= */
window.MFS_SPOTLIGHT = [
  {
    title: "Hellgate Contra Club",
    text: "A new video from Robert Logan featuring the Hellgate Contra Club. Here's to the next generation of Missoula dancers!",
    video: "F58dkxsLEMU",
    link: "videos.html", linkLabel: "More videos",
    from: "2026-11-01", until: "2027-01-31",
  },
];

window.MFS_VENUES = {
  elks: {
    name: "Elks Lodge, 2nd-floor ballroom",
    address: "112 N. Pattee St, Missoula, MT",
  },
  lubrecht: {
    name: "Lubrecht Experimental Forest pavilion",
    address: "Lubrecht Experimental Forest, 38689 MT-200, Greenough, MT",
  },
};

(() => {
  const contraNotes = ["Beginners' workshop 7:30 PM", "Dance 8:00–10:30 PM"];
  const volunteer = (code) => `https://volunteersignup.org/${code}`;
  const contra = (date, which, extra = {}) => ({
    type: "contra",
    title: `${which} Contra Dance`,
    start: `${date}T19:30`, end: `${date}T22:30`, venue: "elks",
    notes: contraNotes, ...extra,
  });
  const english = (date, extra = {}) => ({
    type: "english", title: "English Country Dance",
    start: `${date}T19:00`, end: `${date}T21:00`, venue: "elks",
    music: "More the Merrier",
    notes: ["Easy-to-learn dances, all taught", "No partner needed"],
    link: "english-country.html", linkLabel: "Details", ...extra,
  });
  const swing = (date) => ({
    type: "swing", title: "Swing & Social Dance Party",
    start: `${date}T19:00`, end: `${date}T21:00`, venue: "elks",
    notes: ["15-min intro swing lesson to start", "All ages, no partner needed"],
  });

  window.MFS_EVENTS = [
    // ---- December 2026 ----
    swing("2026-12-02"),
    contra("2026-12-05", "1st Saturday", { caller: "Mark Matthews", music: "Skippin' a Groove", volunteer: volunteer("YY9BA") }),
    english("2026-12-11"),
    contra("2026-12-19", "3rd Saturday", { caller: "Bev Young", music: "Swing Away", volunteer: volunteer("YHMJC") }),

    // ---- January 2027 ----
    contra("2027-01-02", "1st Saturday", { volunteer: volunteer("P38JD") }),
    swing("2027-01-06"),
    {
      type: "class", title: "Intermediate English Country Dance class",
      start: "2027-01-06T19:00", end: "2027-01-06T20:30",
      series: "4 Wednesdays: Jan 6, 13, 20 & 27", teacher: "Mark Matthews",
      notes: ["Pre-registration required"],
      link: "https://go.asapconnected.com/?org=3561#CourseID=378587", linkLabel: "Register",
    },
    english("2027-01-08"),
    contra("2027-01-16", "3rd Saturday", { volunteer: volunteer("CMAPD") }),

    // ---- February 2027 ----
    swing("2027-02-03"),
    {
      type: "class", title: "Beginning English Country Dance class",
      start: "2027-02-03T19:15", end: "2027-02-03T20:30",
      series: "4 Wednesdays: Feb 3, 10, 17 & 24", teacher: "Bev Young",
      notes: ["Pre-registration required"],
      link: "https://go.asapconnected.com/?org=3561#CourseID=315624", linkLabel: "Register",
    },
    contra("2027-02-06", "1st Saturday", { volunteer: volunteer("DJD4J") }),
    english("2027-02-12"),
    contra("2027-02-20", "3rd Saturday", { volunteer: volunteer("TJ49P") }),

    // ---- March 2027 ----
    swing("2027-03-03"),
    contra("2027-03-06", "1st Saturday", { volunteer: volunteer("EPHJW") }),
    english("2027-03-12"),
    contra("2027-03-20", "3rd Saturday", { volunteer: volunteer("7BFQH") }),

    // ---- April 2027 ----
    contra("2027-04-03", "1st Saturday", { volunteer: volunteer("AMHQH") }),
    swing("2027-04-07"),
    english("2027-04-09"),
    contra("2027-04-16", "3rd Saturday", {
      title: "Contra Dance (Friday this month)", volunteer: volunteer("QMHBL"),
      notes: ["Moved to Friday because of the ball", ...contraNotes],
    }),
    {
      type: "english", title: "Jane Austen's Night Out: English Country Ball",
      start: "2027-04-17T18:30", end: "2027-04-17T22:00", venue: "elks",
      notes: ["Our spring ball", "For experienced English country dancers", "Pre-registration required"],
      link: "https://www.missoulafolk.org/ball", linkLabel: "Ball info",
    },

    // ---- May 2027 ----
    contra("2027-05-01", "1st Saturday", { volunteer: volunteer("LW77Q") }),
    swing("2027-05-05"),
    english("2027-05-14"),
    contra("2027-05-15", "3rd Saturday", { volunteer: volunteer("7AAC8") }),

    // ---- Summer 2027 ----
    contra("2027-06-05", "Summer"),
    {
      type: "contra", title: "Lubrecht Summer Contra & Potluck",
      start: "2027-06-19T17:00", end: "2027-06-19T23:00", venue: "lubrecht",
      notes: ["Potluck 5 PM", "Dance 7 PM in the pavilion", "Camp overnight if you like"],
      link: "summer-dances.html", linkLabel: "Details",
    },
    contra("2027-07-03", "Summer"),
    {
      type: "contra", title: "Lubrecht Summer Contra & Potluck",
      start: "2027-07-24T17:00", end: "2027-07-24T23:00", venue: "lubrecht",
      notes: ["Potluck 5 PM", "Dance 7 PM in the pavilion", "Camp overnight if you like"],
      link: "summer-dances.html", linkLabel: "Details",
    },
    contra("2027-08-07", "Summer"),
    contra("2027-09-04", "Summer"),
  ];
})();
