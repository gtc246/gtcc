/* =====================================================================
   GTCELC: single source of truth.
   Every text, number, name, event, link and partner on the site lives here.
   REPLACE: edit values below; js/main.js renders everything from this object.
   ===================================================================== */
/* Helper for people: P(name, role, department, session, {extra fields}).
   Optional extra fields shown in the detail popup: designation, former, bio, email, phone, facebook, linkedin, quote, photo.
   Photos: images/committee/<name-as-slug>.jpg (or set photo:"file.jpg"). */
function P(name, role, dept, session, x) { return Object.assign({ name: name, role: role, dept: dept, session: session }, x || {}); }

/* ---------------------------------------------------------------------
   GALLERIES (photos + videos in each popup)
   Photos:  put 1.jpg, 2.jpg, 3.jpg ... in images/gallery/<id>/   (no config needed)
   Videos:  videos: ["https://youtu.be/...", "https://www.facebook.com/.../videos/...", "my-video.mp4"] on the item,
            or drop video-1.mp4, video-2.mp4 ... in images/gallery/<id>/
   The popup shows videos first, then photos, with arrows. <id> is the id of the event or achievement.
   --------------------------------------------------------------------- */

/* Extra person details (shown when the arrow "More about" is opened):
   P("Name","Role","Dept","Session",{ bio:"...", achievements:["..",".."], contributions:["..",".."],
     sections:[{h:"Heading",items:["..",".."]}], phone:"", email:"", facebook:"", linkedin:"", quote:"" }) */

window.CLUB = {
  name: "Govt. Titumir College English Language Club",   // REPLACE: full club name
  short: "GTCELC",                                       // REPLACE: short name (navbar, titles, frame)
  motto: "Make your English better than before.",
  college: "Govt. Titumir College, Dhaka",
  established: 2019,
  siteUrl: "",                                           // REPLACE: your published URL (used for og:url)
  description: "Govt. Titumir College English Language Club. Practice speaking, listening, reading and writing with 3,000+ members.",

  contact: {
    email: "gtcelc248@gmail.com",                        // REPLACE
    phone: "01756949302",                                // REPLACE
    phoneHref: "+8801756949302",
    address: "Govt. Titumir College, Dhaka, Bangladesh"  // REPLACE
  },
  social: {
    facebook: "https://www.facebook.com/gtcelc"          // REPLACE
  },

  hero: {
    badge: "Recruitment is live. Join whenever you can.",
    title: "Make your English better than before.",
    line1: "Make your English",
    line2: "better than before.",
    sub: "Govt. Titumir College English Language Club. Practice speaking, listening, reading and writing with 3,000+ members.",
    nextEvent: "English Language Carnival"               // REPLACE: shown in the hero preview card
  },

  /* ---------- Stats (count-up row + hero preview) ---------- */
  stats: [
    { key: "members",  value: 3000, suffix: "+", label: "Members" },
    { key: "sessions", value: 147,  suffix: "+", label: "Public sessions" },
    { key: "years",    value: 7,    suffix: "+", label: "Years of service" },
    { key: "festivals", value: "2019", suffix: "", label: "Established Year" }
  ],

  /* ---------- Partners and sponsors (marquee) ---------- */
  // REPLACE: add { name, role, logo } ; logo is optional, file goes in images/partners/
  partners: [
    { name: "IFIC Bank",            role: "Powered by",       logo: "ific-bank.png" },
    { name: "KVillage",             role: "Academic partner", logo: "kvillage.png" },
    { name: "Somokal",              role: "Media partner",    logo: "somokal.png" },
    { name: "Maasranga Television", role: "Media partner",    logo: "maasranga-television.png" },
    { name: "DBC News",             role: "Media partner",    logo: "dbc-news.png" },
    { name: "GTCDC",                role: "Club partner",     logo: "gtcdc.png" },
    { name: "TCITS",                role: "Club partner",     logo: "tcits.png" },
    { name: "GTCRC",                role: "Club partner",     logo: "gtcrc.png" }
  ],

  /* ---------- About ---------- */
  about: {
    intro: "For more than seven years the club has worked for the development of Govt. Titumir College students in English speaking, listening, reading and writing.",
    mission: "To spread English language knowledge among Govt. Titumir College students, and empower them with strong English skills for academic and real-world success.",
    vision: "To create a supportive environment where students can flourish in extracurricular activities and develop their English skills, contributing to their personal growth and the advancement of the college community.",
    objectives: [
      "Enhance speaking, listening, reading and writing through activities, practice and immersion.",
      "Develop public speaking through workshops, competitions and events.",
      "Improve presentation skills.",
      "Foster communication skills through interactive sessions and language exchange.",
      "Cultivate leadership through training, projects and club roles."
    ],
    // "What we do": five areas. Optional photo per area: images/activities/<id>.jpg
    skills: [
      { id: "speak", label: "Speak", line: "Pronunciation, conversation and stage time.", items: ["English pronunciation", "Interactive speaking practice session", "English talk show", "Public speaking and presentation skills", "Weekly public session"] },
      { id: "debate", label: "Debate", line: "Argue, listen and respond.", items: ["English debate", "Occasion-based writing, debate, discussion and competition", "Seminars and special-day celebrations"] },
      { id: "read", label: "Read", line: "Books, poems and Literature Addha.", items: ["Literature Addha: at least one monthly literature gathering", "Reading practice", "Discussion of literature"] },
      { id: "write", label: "Write", line: "Stories, monologues, poems and plays.", items: ["Writing of stories, monologues, poems and plays", "Grammar and vocabulary", "Writing practice"] },
      { id: "learn", label: "Learn", line: "Workshops and everyday practice.", items: ["Workshops on different English skills", "Speaking, listening, reading and writing practice", "Listening practice"] }
    ]
  },

  /* ---------- Journey (timeline). REPLACE: photos go in images/journey/step-1.jpg ... step-6.jpg ---------- */
  journey: [
    { date: "February 10, 2019", title: "It begins", text: "Two friends at Govt. Titumir College felt that English mattered on campus. They decided to build a place where they and their friends could practice it together. That was the beginning of the journey.", photo: "step-1.jpg" },
    { date: "13 March 2021", title: "English Department approval", text: "After seeing the club's work, the English Department became the first department to approve it and back its efforts. Even during COVID, the club kept its members learning and improving.", photo: "step-2.jpg" },
    { date: "16 March 2021", title: "Principal's approval: now official", text: "After many ups and downs, the club finally earned its name and recognition. With the principal's approval, GTCELC became an official club of the college.", photo: "step-3.jpg" },
    { date: "The English-development years", title: "Practice, every week", text: "Once official, the club got to work. Weekly public sessions, workshops, debates, and speaking practice helped every member improve, and the club grew along with them.", photo: "step-4.jpg" },
    { date: "Major events along the way", title: "Celebrations and competitions", text: "Anniversary celebrations, the English Olympiad, the Literature and Cultural Week, and national festival events brought the members together. They also took part in competitions and organized their own challenges and programs.", photo: "step-5.jpg" },
    { date: "Today", title: "3,000+ members", text: "Today GTCELC is a community of over 3,000 members who practice English together and give their best for the club. The journey continues, and we hope to grow even stronger.", photo: "step-6.jpg" }
  ],

  /* ---------- Achievements (scrolling rows; click opens details) ---------- */
  // REPLACE: add photo images/achievements/<id>.jpg ; add more:"longer text" ; groups:[{h,items}] ; date:"..."
  // event:"festival-2" opens that event's full details instead.
  achievements: [
    { id: "festival-2", videos: ["https://youtu.be/B73Uzfmsdgg", "https://youtu.be/0s9aKhad8iE", "https://youtu.be/Ivq397W-uEI", "https://youtu.be/OYlI3wLOKMs"], t: "National English Language Festival 2.0", cat: "Competition", date: "10 to 13 July 2025", d: "The biggest event in the club's history.", event: "festival-2" },
    { id: "festival-1", t: "1st National English Language Festival", cat: "Competition", date: "24 to 26 July 2023", d: "Our first national festival, with the grand finale on 13 December 2023.", event: "festival-1" },
    { id: "olympiad-3", t: "English Olympiad, Season 3 Grand Finale", cat: "Competition", d: "The grand finale of Season 3, organized with our team.", groups: [{ h: "Grand finale team", items: ["Zahid Hasan Rakib, former President", "Anik Khan, former Secretary of International Affairs", "Tahamina Najnin Tonny, Former Vice President"] }] },
    { id: "prologue", videos: [], t: "PROLOGUE Magazine Fest 2025", cat: "Event", date: "30 June 2025", d: "The launch of the club's first departmental magazine.", event: "prologue" },
  {
  id: "literature-week-2024",
  t: "Literature and Cultural Week 2023",
  cat: "Event",
  d: [
    "Congratulations to Zahid Hasan Rakib and Md Tamjid Hossain on their outstanding performance in the English Extempore Speech event at the Literature and Cultural Week 2023, held at Teachers’ Council Milonayoton, Government Titumir College, Dhaka.",
    "🥇 First position: Zahid Hasan Rakib",
    "🥈 Second position: Md Tamjid Hossain",
    "Zahid Hasan Rakib also secured second position in the PowerPoint Slide Presentation event.",
    "We are proud to have such talented individuals as the President and Vice-President of GTCELC, both holding a B.A. in English from Govt. Titumir College. Keep shining and making us proud!",
  ],
},
    { id: "education-week-2024", t: "National Education Week 2024", cat: "Event", d: "Several of our members won awards at National Education Week 2024.", more: "Our club joined the national education week celebration, and several GTCELC members brought home awards. We are immensely proud of all our winners. Your success is a testament to your hard work and passion. Keep shining and inspiring us all!", groups: [{ h: "Our Champions", items: [
  "Saiful Islam, Treasurer of GTCELC: 1st at the district level and also at the national level",
  "Md Al Amin, General Secretary of GTCELC: 2nd runner-up in Extempore Speech",
  "Jinan Islam, Secretary of Communication: 1st runner-up in Extempore Speech and Poem Recitation",
  "Md. Tamim Mia, Faculty Coordinator of GTCELC: Champion in Poem Recitation",
  "Jannatul Bushra, Faculty Coordinator of GTCELC: 1st runner-up in Storytelling"
] }] },
   { id: "mamun-debate", t: "Shaheed Mamun Memorial 3rd Inter-Department Debate Competition", cat: "Competition", d: "Two of our members won in the public speaking segment of the debate competition.", more: "We are thrilled to announce that two of our talented members from GTCELC have emerged victorious in the Shaheed Mamun Memorial 3rd Inter-Department Debate Competition in the public speaking segment! Your dedication and eloquence have made us incredibly proud. We look forward to seeing even more achievements from our members in the future!", groups: [{ h: "Our Winners", items: [
  "Saiful Islam Rakib, Assistant Secretary of English Debate",
  "Arif Ahmed, IT Secretary"
] }, { h: "Segment", items: [
  "Public Speaking"
] }] },
   { id: "yci-award", videos: ["https://youtu.be/vxbnZC3RmJc"], t: "YCI Leadership Award", cat: "Award", d: "YCI Leadership Award এর জন্য ৩০০ টি বিশ্ববিদ্যালয় ক্লাব নমিনেশন জমা দেওয়ার পর ভিডিও প্রেজেন্টেশন, অনলাইন ভোটিং এবং সর্বশেষ জুরি বোর্ড এর সামনে ভাইভা প্রদানের পর টপ ২৫ এর লিস্ট আমাদের হাতে জমা পড়েছে।টপ ২৫ টি বিশ্ববিদ্যালয় ক্লাবে জায়গা করে নেওয়ায় অভিনন্দন Govt. Titumir College English Language Club- GTC ELC!" },
    { id: "winners", t: "Various competitions and winners", cat: "Award", d: "Many members have won prizes in club contests." },
    { id: "anniversaries", videos: ["https://youtu.be/ukSKiDdJ57U", "https://youtu.be/cDLNxkd3Asg", "https://youtu.be/RNAajwOnnMM"], t: "1st to 7th Anniversary Celebrations", cat: "Event", d: "Every year since 2019, celebrated together.", groups: [{ h: "Anniversary dates", items: ["1st: 10 February 2020", "2nd: 10 February 2021", "3rd: 10 February 2022", "4th: 10 February 2023", "5th: 10 February 2024", "6th: 10 February 2025", "7th: 10 February 2026"] }] },
    { id: "naveeds-comedy", t: "Naveed's Comedy Club", cat: "Event", d: "A lively session with the club." },
    { id: "meet-rafsan", t: "Meet with Rafsan", cat: "Event", d: "We met our special guest Rafsan Sabab, who will join our mega event and three-year celebration.", more: "Alhamdulillah, we have met with our special guest Rafsan Sabab, and he has assured us that he will come to our mega event as well as our three-year celebration program. We are really happy about his cordial response. Get ready to meet well-known people and celebrities!", groups: [
  { h: "Special guest", items: [
    "Rafsan Sabab"
  ] },
  { h: "He will join us at", items: [
    "Our mega event",
    "Our three-year celebration program"
  ] }
] },
    { id: "our-graffiti", t: "Our Graffiti", cat: "Event", d: "Our executive members created a graffiti piece celebrating freedom through art.", more: "Celebrating freedom through art. Our GTCELC executive members united to create a vibrant graffiti piece, embodying the spirit of our nation's victory. After hours of dedication and creativity, we proudly present this tribute to our collective joy and unity.", groups: [
  { h: "Theme", items: [
    "Celebrating freedom through art",
    "The spirit of our nation's victory"
  ] },
  { h: "Special thanks", items: [
    "Ema",
    "Nusrat",
    "Anika"
  ] }
] },
    { id: "collab-eo", t: "Collaboration with EO", cat: "Collaboration", d: "GTCELC and English Olympiad worked together for the Season 4 Selection Round.", more: "GTCELC and English Olympiad (EO) came together for the English Olympiad Season 4 Selection Round. Our dedicated members took part with great passion and skill, and EO gave them a platform to show it. We are proud of their enthusiasm and commitment, and grateful to the EO team for this partnership. Together we are helping more learners practice and grow. Stay tuned for more updates as we continue to shine side by side.", groups: [
  { h: "Partners", items: [
    "Govt. Titumir College English Language Club (GTCELC)",
    "English Olympiad (EO)"
  ] },
  { h: "What we did together", items: [
    "English Olympiad Season 4 Selection Round",
    "GTCELC members took part with passion and skill"
  ] }
] },
    { id: "entrepreneurship-2023", t: "Entrepreneurship Conference 2023", cat: "Collaboration", date: "2023", d: "We took part in the 5th Anniversary and Entrepreneurship Conference 2023 as part of English Olympiad.", more: "We participated in the \"নিজের বলার মতো একটা গল্প\" Foundation 5th Anniversary and Entrepreneurship Conference 2023 as a part of English Olympiad. Cordial thanks to the honourable Amaan Sulaiman Sir, Founder and CEO of English Olympiad, for inviting us.", groups: [
  { h: "Event", items: [
    "\"নিজের বলার মতো একটা গল্প\" Foundation 5th Anniversary",
    "Entrepreneurship Conference 2023"
  ] },
  { h: "Our part", items: [
    "Participated as a part of English Olympiad"
  ] },
  { h: "Special thanks", items: [
    "Amaan Sulaiman Sir, Founder and CEO of English Olympiad, for inviting us"
  ] }
] },
    { id: "ec23-approved", t: "EC 23 Approved Day", cat: "Event", date: "13 March 2021", d: "Govt. Titumir College English Language Club got officially approved.", more: "The Department of English at Govt. Titumir College has established an English Language Club with the motto \"Make your English better than before\". The club was permitted by the Head of the English Department, then approved by our honorable Vice-Principal madam, and finally permitted by the honorable Principal sir. Now we have a language club on our campus, and we can call it Govt. Titumir College English Language Club. Alhamdulillah, our honorable teachers of the Department of English have highly appreciated and helped us to run this organization. We are really grateful to them.", groups: [
  { h: "How we got approved", items: [
    "Permitted by the Head of the English Department",
    "Approved by the honorable Vice-Principal madam",
    "Permitted by the honorable Principal sir"
  ] },
  { h: "Where it began", items: [
    "Started unofficially on 10 March 2019 with the motto \"Start your journey of learning\"",
    "A group of students with one shared dream: a platform where everybody can practice English"
  ] },
  { h: "What the club offers", items: [
    "Improving learning ability and creating centers of excellence",
    "A transparent environment of ongoing knowledge sharing, networking, collaboration and team learning",
    "Practice in the four basic skills: reading, writing, listening and speaking"
  ] },
  { h: "Our belief", items: [
    "Teamwork accomplishes the dream work"
  ] }
] },
   { id: "headman-academy", t: "Headman Academy", cat: "Collaboration", d: "We met with Headman Academy to plan workshops, seminars and training sessions for our members.", more: "We met with Headman Academy to arrange various kinds of workshops, seminars and training sessions for the members of GTCELC. We were deeply touched by their warmth and hospitality during our visit. Many more surprises are coming very soon. Stay with us and make your English better than before!", groups: [
  { h: "What we planned", items: [
    "Workshops",
    "Seminars",
    "Training sessions"
  ] },
  { h: "Special thanks", items: [
    "Emam Hossain Sir"
  ] }
] },
    { id: "tesol-bangladesh", t: "TESOL Bangladesh", cat: "Collaboration", date: "5 June 2022", d: "A partnership for English language teaching and learning. Muhammad Yeasir Sir joined us as a guest speaker.", more: "Let's meet another guest speaker for the 3rd Anniversary Celebration and Orientation Program of GTCELC, held on Sunday, 5th June 2022 at Shaheed Barkat Milanayton, Govt. Titumir College, Dhaka.", groups: [
  { h: "Guest speaker", items: ["Muhammad Yeasir Sir"] },
  { h: "Education and qualifications", items: [
    "CELTA, University of Cambridge, UK",
    "TESOL, American TESOL Institute, India",
    "MA in English (ELT), Eastern University",
    "BBA and MBA, University of Dhaka",
    "Board Stand in HSC and achieved Prime Minister's Award"
  ] },
  { h: "Founder of", items: [
    "TESOL Bangladesh and TESOL Corporate",
    "Bangladesh Online School, TESOLTV, TESOLRADIO, TESOLPODCAST and Shikkhashongbad.com",
    "Scientiko Ltd., Shop41 and TESOLUK.co.uk"
  ] },
  { h: "ESL trainer at", items: [
    "Prime Minister's Office",
    "NAPD, BCS Administration Academy and ICT Ministry",
    "a2i and Shikkhok Batayon",
    "Bangladesh Police and Army run educational institutes"
  ] },
  { h: "Previously worked at", items: [
    "United International University (UIU)",
    "State University of Bangladesh (SUB)"
  ] }
] },
    { id: "vice-principal", t: "Meeting with the new Vice-Principal", cat: "Event", d: "We welcomed our new Vice-Principal and shared the club's work with him.", more: "We had the pleasure of meeting our new Vice-Principal. We extended a warm welcome and are hopeful for the positive impact his leadership will bring to our college. Excited for the future ahead!", groups: [
  { h: "What happened", items: [
    "Met our new Vice-Principal",
    "Extended a warm welcome on behalf of the club"
  ] },
  { h: "Our hope", items: [
    "A positive impact from his leadership on our college"
  ] }
] },
    { id: "art-exhibition-2023", t: "Titumir Art Club Exhibition 2023", cat: "Collaboration", date: "2023", d: "We showcased GTCELC at the Titumir Art Club Exhibition 2023.", more: "GTCELC took a delightful journey into the world of art at the Titumir Art Club Exhibition 2023! Joining forces with creative minds, we showcased our club at the Shaheed Barakat Auditorium, Government Titumir College, Dhaka. Our stunning contribution was created by Israt Jahan Ema, Secretary of Media & Publication of GTCELC. Thanks to Titumir Art Club (TAC) for their mind-blowing arrangement.", groups: [
  { h: "Venue", items: [
    "Shaheed Barakat Auditorium, Government Titumir College, Dhaka"
  ] },
  { h: "Our contribution", items: [
    "Created by Israt Jahan Ema, Secretary of Media & Publication of GTCELC"
  ] },
  { h: "Special thanks", items: [
    "Titumir Art Club (TAC), for the mind-blowing arrangement"
  ] }
] },
    { id: "digital-classroom", t: "Digital Classroom", cat: "Event", d: "Learning English with digital tools." }
  ],
  // Alumni abroad: hidden for now. REPLACE: send the list later and it will be added.
  alumni: [],

  /* ---------- Committee ---------- */
  committeeTerm: "January 2026 to January 2027",
  committee: {
    admin: [
     P("Dr. Paritosh Mondal", "Adviser", "English", "", {
  designation: "Professor",
  email: "m.paritoshmondal@gmail.com",
  fields: [
    { k: "BCS batch", v: "22nd" },
    { k: "Institution", v: "Government Titumir College, Bir Uttam AK Khandakar Road, Mohakhali, Dhaka-1213" }
  ],
  sections: [
    { h: "Academic interests", items: [
      "ICT in ELT",
      "English language and literature teaching",
      "Curriculum and syllabus design"
    ] }
  ]
}),
      P("Md. Nadimul Haq", "Moderator", "English", "", {
  designation: "Assistant Professor",
  email: "mdnadimulhaq@gmail.com",
  fields: [
    { k: "BCS batch", v: "33rd" },
    { k: "Institution", v: "Government Titumir College, Bir Uttam AK Khandakar Road, Mohakhali, Dhaka-1213" }
  ],
  sections: [
    { h: "Academic and co-curricular roles", items: [
      "English language and literature instruction",
      "Literary & Cultural Secretary, Government Titumir College Staff Council"
    ] }
  ]
}),
      P("A S Al Mohaimin Khan", "Co-Moderator", "English", "", {
  designation: "Assistant Professor",
  email: "mohaimin053@gmail.com",
  fields: [
    { k: "BCS batch", v: "35th" },
    { k: "Institution", v: "Government Titumir College, Bir Uttam AK Khandakar Road, Mohakhali, Dhaka-1213" }
  ],
  sections: [
    { h: "Academic interests and club role", items: [
      "English language teaching and public speaking development",
      "Co-Moderator of the GTC English Language Club, focusing on debates, extempore speeches and analytical communication"
    ] }
  ]
}),
    ],
    mentors: [
      P("Mamun Hossain", "Mentor", "English", "2021–22 (MA)", { former: "President & Founder" }),
      P("Zahid Hasan Rakib", "Mentor", "English", "2021–22 (MA)", { former: "President & Founder" }),
      P("Md Tamjid Hossain", "Mentor", "English", "2021–22 (MA)", { former: "Vice President" }),
      P("Monirul Hasan", "Mentor", "English", "2022–23 (MA)", { former: "Vice President" }),
      P("Md Ataour Rahman", "Mentor", "English", "2019–20", { former: "Joint Treasurer" }),
      P("Jahanara Yeasmin", "Mentor", "Sociology", "2019–20", { former: "Vice President" }),
      P("MD. Al Amin", "Mentor", "English", "2019–20", { former: "President", photo: "md-al-amin-mentor.jpg" }),
      P("Tahamina Najnin Tonny", "Mentor", "Mathematics", "2019–20", { former: "Vice President" }),
      P("Md. Saiful Islam Rakib", "Mentor", "English", "2020–21", { former: "General Secretary" }),
      P("Fahmida Sultana", "Mentor", "Zoology", "2019–20", { former: "Debate Secretary" })
    ],
    executives: [
     P("Md. Fardin Al Rubaiyat", "President", "English", "2021-22", {
  sections: [
    { h: "Work experience", items: [
      "Faculty Member, Creative IT Institute (Oct 2026 to present)",
      "Sales & Marketing Manager, Vision Limo Group (Jun 2026 to Sep 2026)",
      "Operations Specialist, Vision Limo Group (Nov 2025 to Jun 2026)",
      "Junior Video Editor, Studygram (Mar 2025 to Sep 2025)",
      "Voice Over Artist, Seo2Maker (Feb 2024 to Jan 2025)"
    ] }
  ]
}),
     P("Md Hasan Ali", "Vice President", "Political Science", "2020-21", {
  fields: [
    { k: "Education", v: "Bachelor of Social Science (completed)" },
    { k: "Currently", v: "Admin Officer, Bangladesh Animal Welfare Association (Animal Clinic)" }
  ],
  achievements: [
    "Convener, National English Language Festival 2.0 (NELF 2.0)",
    "1st Runner-up, Grammar and Vocabulary Competition, National English Language Festival 2.0",
    "1st Runner-up, Essay Competition on the Historic 7th March Speech (\"A Poet of Politics\"), organized by GTCELC (2024)"
  ],
  sections: [
    { h: "Roles at GTCELC", items: [
      "Vice President (Jan 2026 to present)",
      "Treasurer (2025)",
      "Secretary of Social Media (2024)",
      "Faculty Coordinator (2023)"
    ] },
    { h: "Work outside the club", items: [
      "Admin Officer, Bangladesh Animal Welfare Association (Animal Clinic)",
      "Head of Creative, Viga Communication",
      "Wildlife Conservation Activist"
    ] },
    { h: "Save Wildlife And Nature (SWAN)", items: [
      "Secretary of Learning and Development (October 2024 to present)",
      "Takes part in awareness campaigns for wildlife conservation and snake bite awareness",
      "Rescues wildlife with the permission of the Forest Department"
    ] }
  ]
}),
      P("Fatema Jahan Anika", "General Secretary", "English", "2021-22"),
      P("Jannatul Boshra", "Asst. General Secretary", "English", "2022-23"),
      P("Nusrat Jahan Chowdhury", "Organizing Secretary", "Botany", "2022-23"),
      P("Samiul Islam", "Joint Secretary", "Geography", "2021-22"),
      P("Afrina Akter", "Joint Secretary", "English", "2021-22", {
  achievements: [
    "Best Presenter in a Canva presentation",
    "Debater",
    "Managed hosting at several events",
    "Poem reciter",
    "News writer for several online and offline newspapers"
  ]
}),
      P("Sumon Islam", "Treasurer", "English", "2022-23", {
  fields: [
    { k: "Also working as", v: "Spoken English Instructor, Eliash English World" }
  ],
  sections: [
    { h: "Current roles and responsibilities", items: [
      "Executive Member (Treasurer), Govt. Titumir College English Language Club (GTCELC)",
      "Spoken English Instructor at Eliash English World",
      "Convenor Team Member of the National English Language Festival, organized by GTCELC"
    ] },
    { h: "Previous leadership roles", items: [
      "Former Joint Treasurer, GTCELC",
      "Former Coordinator, GTCELC"
    ] }
  ],
  achievements: [
    "Best Presenter, August 2026",
    "Best Executive, May 2026",
    "Best Executive, July 2025",
    "1st Runner-up, GTCELC Writing Competition, 2024",
    "1st Runner-up, GTCELC 10-Day Speaking Competition, 2024"
  ]
}),
      P("Yeakub Hossain", "Joint Treasurer", "Political Science", "2022-23"),
      P("GM Nafiul Bashar Ullas", "Office Secretary", "Economics", "2022-23", {
  sections: [
    { h: "Roles", items: [
      "Coordinator (10 Feb 2025 to 4 Feb 2026)",
      "Office Secretary (5 Feb 2026 to present)",
      "Video Convenor, Recruitment 7.0",
      "Convener Member, National English Language Festival 2.0"
    ] }
  ],
  achievements: [
    "Best Coordinator of the Month (July 2025)",
    "Best Speaker of the Week (September 2025)",
    "Best Executive of the Month (February 2026)",
    "Best Presenter of the Month (July 2026)"
  ]
}),
            P("Mohsin Hossain", "Head of Public Relations", "Political Science", "2023-24", {
  fields: [
    { k: "Degree", v: "Bachelor of Social Science (BSS) Honours, Political Science, Dhaka Central University" },
    { k: "College", v: "Government Titumir College, Dhaka" },
    { k: "Earlier education", v: "Dakhil, Kaderia Taheria Dakhil Madrasa; HSC, Sabujbagh Govt. College, Dhaka" }
  ],
  achievements: [
    "Runner-up, English Debate Competition, GTC ELC National English Language Fest (2025)",
    "DOT, GTC ELC National English Language Fest (2025)",
    "Top Five Debater, Freshers' Debate Competition, Government Titumir College Debate Club",
    "Multiple debate championship achievements, Government Titumir College, Dhaka"
  ],
  sections: [
    { h: "Roles at Government Titumir College", items: [
      "Head of Public Relations, English Language Club (present)",
      "Organizing Team Member, GTC ELC National English Language Fest (2025)"
    ] },
    { h: "Awards at Sabujbagh Govt. College, Dhaka", items: [
      "Champion, Intra-College Debate Competition (2022 and 2023)",
      "First Place, Extempore Speech Competition, National Education Week (2022 and 2023)",
      "Debate Champion, National Literature Week (2022 and 2023)"
    ] },
    { h: "Awards at Kaderia Taheria Dakhil Madrasa", items: [
      "Most Ethical Student Award (2018 and 2019)",
      "Champion, Intra-Madrasah Debate Competition (2018 and 2019)",
      "Best Development Project Fundraising Award (2019), as a student representative who contributed to the highest fundraising amount for the madrasa development project"
    ] },
    { h: "Leadership and club roles, Sabujbagh Govt. College", items: [
      "Co-Founder and Founding Organizing Secretary, English Language Club",
      "Former President, Debate Club",
      "Former Head of Public Relations, Science Club",
      "Founder, Sports Club",
      "Former Rover Mate, Rover Scout Group",
      "Former Chief Volunteer, Bangladesh Red Crescent Unit"
    ] },
    { h: "Event organization and management", items: [
      "Organizer, Inter-College Life Skills, Science & Technology Fair (2022)",
      "Organizer, First National English Language & Life Skills Carnival (2023), English Language Club",
      "Advisor, Second National English Language & Life Skills Carnival (2024), English Language Club",
      "Organizer, National Science Fest (2024), Science Club",
      "Advisor, Intra-College Science Fest (2024), Science Club"
    ] },
    { h: "Sports and team management", items: [
      "Cricket Team Player and Captain, Kaderia Taheria Dakhil Madrasa",
      "Former Football Team Player, Sabujbagh Govt. College",
      "Former Cricket Team Player, Sabujbagh Govt. College",
      "Football Team Manager, Sabujbagh Govt. College",
      "Cricket Team Coach, Sabujbagh Govt. College",
      "Chief Selector, All Sports Division, Sabujbagh Govt. College"
    ] },
    { h: "Constitution writing and institutional development", items: [
      "Constitution Writer, English Language Club, Sabujbagh Govt. College",
      "Constitution Writer, Debate Club, Sabujbagh Govt. College",
      "Associate Constitution Writer, Science Club, Sabujbagh Govt. College",
      "Constitution Writer, Sports Club, Sabujbagh Govt. College",
      "Co-Proposer, Alumni Association Initiative, Sabujbagh Govt. College (2025 to present)",
      "Associate Constitution Writer, Alumni Association, Sabujbagh Govt. College (2025 to present)"
    ] },
    { h: "Advisory and mentoring", items: [
      "Advisor, Science Club, Sabujbagh Govt. College (2024 to 2025)",
      "Advisor, English Language Club, Sabujbagh Govt. College (2024 to 2026)",
      "Advisor, Debate Club, Sabujbagh Govt. College (2024 to 2026)",
      "Debate Judge at various educational institutions",
      "Speech Competition Judge at various educational institutions",
      "Extempore Speech Competition participant at various events"
    ] },
    { h: "Scouting", items: [
      "Participant and International Service Team (IST) Rover, 11th National Scout Jamboree and 32nd Asian Scout Jamboree (2023)",
      "Safety and Security Unit Member, served as an IST Rover at the 32nd Asian Scout Jamboree"
    ] }
  ]
}),
      P("Md. Kaiumur Rahman", "Debate Secretary", "English", "2022-23"),
     P("Jubaida Gulshan Ara", "Secretary of Communication", "English", "2023-24", {
  achievements: [
    "Champion, Spelling Bee competition, National English Language Festival 2.0",
    "Champion, Grammar and Vocabulary competition, National English Language Festival 2.0",
    "Champion, The Art of Speaking Challenge"
  ]
}),
      P("Sabrina Rahman Oishi", "Secretary of Media and Publications", "English", "2023-24"),
      P("Md. Fahim Islam", "Secretary of Human Resources", "English", "2022-23"),
      P("Md. Rakibul Islam Rakib", "Executive Member", "English", "2022-23"),
      P("Nafcea Akter", "Executive Member", "English", "2023-24")
    ],
    coordinators: [
      P("Jannatul Maowa", "Faculty Coordinator", "Management", "22–23"),
      P("Ridoy Hasan Manik", "Faculty Coordinator", "English", "22–23"),
      P("Mir Mahim", "Faculty Coordinator", "English", "22–23"),
      P("Aysha Aktar", "Faculty Coordinator", "Bangla", "23–24"),
      P("Rabeya Binta Mostafa", "Faculty Coordinator", "Social Work", "23–24"),
      P("Sadia Akter Noyon", "Faculty Coordinator", "English", "23–24"),
      P("Asifur Rahman Khan", "Faculty Coordinator", "Finance and Banking", "23–24"),
      P("Md Kazim Akondo", "Faculty Coordinator", "Botany", "23–24"),
      P("Md. Riyad Sharif", "Faculty Coordinator", "Management", "23–24"),
      P("Md. Muntasir Rhaman", "Faculty Coordinator", "English", "23–24"),
      P("Lutfun Nahar Takwa", "Faculty Coordinator", "English", "2023–24"),
      P("Rubaid Hossen Sadi", "Faculty Coordinator", "English", "2023–24"),
      P("Md. Saifur Rahman", "Faculty Coordinator", "English", "2023–24"),
      P("Romana Afroz Naima", "Faculty Coordinator", "Chemistry", "2024–25"),
      P("Sayem Talukder Eram", "Faculty Coordinator", "Mathematics", "2024–25"),
      P("Md. Al Amin", "Faculty Coordinator", "Bangla", "2024–25", { photo: "md-al-amin-coordinator.jpg" }),
      P("Kazi Rehnuma Tabassum", "Faculty Coordinator", "Finance and Banking", "2024–25"),
      P("Sanjana Afrin Monira", "Faculty Coordinator", "Chemistry", "2024–25")
    ]
  },
   committeePanels: [
    { key: "admin", title: "Admin panel", sub: "Adviser and moderators" },
    { key: "mentors", title: "Mentor panel", sub: "Former leaders who guide us" },
    { key: "executives", title: "Executive panel", sub: "The current committee" },
    { key: "coordinators", title: "Faculty coordinators", sub: "Department connections" }
  ],

  /* ---------- Previous committees (scanned lists) ---------- */
  previousCommittees: [
    { year: "2025", term: "January 2025 to January 2026", president: "Md Al Amin", gs: "MD Saiful Islam Rakib", pages: ["2025-1.jpg", "2025-2.jpg"] },
    { year: "2024", term: "January 2024 to January 2025", president: "Golam Kibria Moaaj", gs: "Md. Alamin", pages: ["2024-1.jpg", "2024-2.jpg"] },
    { year: "2023", term: "January 2023 to January 2024", president: "Zahid Hasan Rakib", gs: "Md Jahangir Alam", pages: ["2023-1.jpg", "2023-2.jpg"] },
    { year: "2020", term: "Notice dated 6 May 2020", president: "Mamun Hossain", gs: "Mamunur Rahman Ayman", pages: ["2020-1.jpg"] }
  ],

  /* ---------- Hall of Fame (banner under the committee cards) ----------
     REPLACE: photos go in images/hall-of-fame/<name-as-slug>.jpg  (or set photo:"file.jpg").
     Missing photos show an initials avatar, so the banner always looks finished.
     Optional per person (shown in the popup): bio, achievements:[..], contributions:[..], quote, email, phone, facebook, linkedin,
     sections:[{h:"Heading",items:[..]}], fields:[{k:"Label",v:"Value"}].  roles = one line per position held. */
  hallOfFame: {
    eyebrow: "Hall of Fame",
    intro: "The leaders who built GTCELC from its first day. Open a portrait to read their story.",
        people: [
      {
        name: "Md Mamun Hossain",
        roles: [{ role: "Founding President", years: "2021–2022" }],
        bio: "Md Mamun Hossain is where the story of GTCELC begins. Together with his fellow founder, he started a club where students could practise English with one another and grow as learners, not alone but together. What began as a shared idea between friends was shaped by him into a real, well-built club. The club that thousands of students belong to today stands on the foundation he and his co-founder laid.",
        achievements: [
          "Co-founded GTCELC and served as its Founding President",
          "Built the club's first structure and culture from the ground up"
        ],
        contributions: [
          "Created a space where students practise English together",
          "Shaped the club in the best possible way from day one",
          "Set the vision that the club still follows today"
        ],
        quote: "We started with a simple idea: learn English together, and grow together."
      },
      {
        name: "Zahid Hasan Rakib",
        roles: [
          { role: "Founding General Secretary", years: "2021–2022" },
          { role: "President", years: "2022–2023" }
        ],
        bio: "Zahid Hasan Rakib was the second founder, standing beside the Founding President from the very first day. As Founding General Secretary he helped turn their shared dream into a working club. He then stepped up as the next generation's President, carrying the founders' legacy forward and making the club stronger than it was before. Between the two of them, they created everything GTCELC is today.",
        achievements: [
          "Co-founded GTCELC as its Founding General Secretary",
          "Became President for 2022–2023, the first leader of the next generation"
        ],
        contributions: [
          "Helped design and shape the club with the Founding President",
          "Carried the founders' legacy from one generation to the next",
          "Kept the club growing and improving as President"
        ],
        quote: "A club is only as strong as the legacy we pass on."
      },
      {
        name: "Md Jahangir Alam",
        roles: [{ role: "General Secretary", years: "2022–2023" }],
        bio: "Md Jahangir Alam played a vital role at a time when the club was facing difficulty. When things were uncertain, he stepped in, steadied the club and helped shape it in a better way. Through his effort the club recovered and grew to one of its strongest points up to that time. His contribution is remembered as proof that a good member can carry a club through its hardest days.",
        achievements: [
          "Served as General Secretary for 2022–2023",
          "Helped the club through a difficult period"
        ],
        contributions: [
          "Played a vital role when the club was in trouble",
          "Helped reshape the club in a stronger and better way",
          "Helped the club grow to a new peak"
        ],
        quote: "When the club needed us most, we stood up together."
      },
      {
        name: "Golam Kibria Moaaj",
        roles: [{ role: "President", years: "2024–2025" }],
        bio: "Golam Kibria Moaaj led GTCELC in 2024–2025 as a beacon of the new generation. Under his presidency the club moved into its next chapter. He welcomed fresh faces and fresh ideas, and helped the club grow with them. His term is remembered as a smooth and positive time in which the club developed and looked forward with confidence.",
        achievements: [
          "Served as President for 2024–2025",
          "Introduced a new generation of members to the club"
        ],
        contributions: [
          "Guided the club into its next generation",
          "Helped new members find their place and their voice",
          "Helped the club develop and move forward"
        ],
        quote: "A new generation brings new energy, and a club has to be ready for it."
      },
      {
        name: "Md Alamin",
        roles: [
          { role: "President", years: "2025–Present" },
          { role: "General Secretary", years: "2024–2025" }
        ],
        bio: "Md Alamin first served the club as General Secretary in 2024–2025 and then became its President in 2025. Many members see him as the greatest leader the club has had. Under his leadership GTCELC rose to the highest point in its history and introduced itself to the whole nation at the very top level. His guidance moved the club into its next stage, and it grew stronger, bigger and better than ever before.",
        achievements: [
          "Served as General Secretary for 2024–2025",
          "Leading the club as President from 2025 to the present",
          "Took the club to its highest point so far"
        ],
        contributions: [
          "Introduced GTCELC to the whole nation at the highest level",
          "Guided the club into its next stage of growth",
          "Helped the club grow far stronger than before"
        ],
        quote: "Our club's story is still being written, and the best chapters are ahead."
      },
      {
        name: "Md Saiful Islam Rakib",
        roles: [{ role: "General Secretary", years: "2025–Present" }],
        bio: "Md Saiful Islam Rakib serves as General Secretary and works side by side with the President. Under his leadership and guidance the club has learned to handle every situation that comes its way, and to do it with confidence. With his help the team works well together and the club keeps growing to a far better place than where it stands today. Many members credit his steady hand for how smoothly the club runs.",
        achievements: [
          "Serving as General Secretary from 2025 to the present",
          "Helped the club handle its challenges with confidence"
        ],
        contributions: [
          "Handles the club's day-to-day work and keeps everyone together",
          "Helps the team stay steady and cope with every situation",
          "Helps the club keep growing to a better place"
        ],
        quote: "When a team works as one, every challenge becomes manageable."
      }
    ]
  },


  /* ---------- Magazine (flipbook) ---------- */
  // REPLACE: put page images in images/magazine/ named 1.jpg, 2.jpg, 3.jpg ... (page 1 = front cover, last = back cover).
  // Any size works; the book adapts to the shape of page 1. Page count is detected automatically.
  // If the count is not detected, set pages: 36 (your real number). Optional PDF: pdf: "images/magazine/prologue.pdf"
  // (used for a Download button, and to build the book when no page images exist).
  magazine: {
    title: "PROLOGUE",
    intro: "The first departmental magazine of GTCELC. Turn the pages: tap or click the sides, use the arrows, or swipe.",
    folder: "images/magazine",
    ext: "",        // "" = auto (jpg, jpeg, png, webp)
    pages: 0,       // 0 = auto count
    pdf: ""
  },

  /* ---------- Why join: "What do you want to get better at?" ---------- */
  why: [
    { q: "I freeze when I have to speak English", t: "Speak with confidence", text: "Practice in a friendly room where mistakes are welcome, then take the stage when you are ready.", items: ["Weekly public session", "Interactive speaking practice session", "English pronunciation", "30 Days English Speaking Challenge (upcoming)"], first: "Come to a weekly public session." },
    { q: "I find spoken English hard to follow", t: "Listen and understand", text: "Hear English in real conversations, not only in textbooks.", items: ["English talk show", "Interactive sessions and language exchange", "Listening practice"], first: "Join an interactive session and listen first." },
    { q: "I want to read and talk about books", t: "Read and discuss literature", text: "Share books, poems and ideas with people who enjoy them.", items: ["Literature Addha, our monthly literature gathering", "Reading practice", "Discussion of literature"], first: "Join the next Literature Addha." },
    { q: "I want to write better", t: "Write creatively", text: "Turn your thoughts into stories, monologues, poems and plays.", items: ["Writing of stories, monologues, poems and plays", "Grammar and vocabulary", "Occasion-based writing", "Our magazine, PROLOGUE"], first: "Bring something you wrote." },
    { q: "I want to debate and present", t: "Present and persuade", text: "Learn to build an argument and deliver it clearly.", items: ["English debate", "Public speaking and presentation skills", "10-Day Public Speaking Workshop (upcoming)", "Competitions and national festivals"], first: "Watch a debate, then try one." },
    { q: "I want to lead and meet people", t: "Lead and belong", text: "Join 3,000+ learners from every department and take a role in the club.", items: ["Club roles and committees", "Organizing events and projects", "Friends and mentors from many departments"], first: "Become a member and say hello." }
  ],

  /* ---------- Events ---------- */
  // cat ids: national | orientation | farewell | anniversary | competition | workshop | publication
  // highlight:true puts the event in the big slider. Photo: images/events/<id>.jpg (auto-used if present)
  // REPLACE: fill the empty dates and add more events as you go.
  eventCats: [
    { id: "all", label: "All" }, { id: "national", label: "National festivals" }, { id: "orientation", label: "Orientations" },
    { id: "farewell", label: "Farewells" }, { id: "anniversary", label: "Anniversaries" }, { id: "competition", label: "Competitions" },
    { id: "workshop", label: "Workshops" }, { id: "publication", label: "Publications" }
  ],
  events: [
    {
      id: "festival-2", videos: ["https://youtu.be/B73Uzfmsdgg", "https://youtu.be/0s9aKhad8iE", "https://youtu.be/Ivq397W-uEI", "https://youtu.be/OYlI3wLOKMs"], title: "National English Language Festival 2.0", cat: "national", highlight: true,
      tagline: "Inspiring expression and transformative literary experiences.",
      date: "10 to 13 July 2025", place: "Govt. Titumir College, Dhaka",
      desc: "The biggest event in the club's history: 7 individual events and 1 group event for Intermediate, Honours and Master's students.",
      details: [
        { h: "Individual events", items: ["Public Speaking Competition", "Extempore Speech", "Creative Writing Competition", "English Poem Recitation", "Spelling Bee", "Visual Narration", "Grammar and Vocabulary Competition"] },
        { h: "Group event", items: ["English Debate Competition (Asian Parliamentary style)"] },
        { h: "Schedule", items: ["Day 1, 10 July: Debate, Public Speaking, Spelling Bee, Poem Recitation", "Day 2, 13 July: Debate (continued), Extempore, Creative Writing, Visual Narration", "Prize Giving Ceremony: 3 August 2025"] },
        { h: "Help", items: ["Gmail: gtcelc248@gmail.com"] }
      ],
    },
    {
      id: "festival-1", videos: ["https://youtu.be/eo-ryq0OQ1Q?si=5dRkzjLNm_7DFlnR"], title: "1st National English Language Festival 2023", cat: "national",
      tagline: "The biggest outdoor event in the college's history.",
      date: "24 to 26 July 2023 · Grand finale 13 December 2023", place: "Govt. Titumir College, Dhaka",
      desc: "14 individual events and 2 group events, from Standup Comedy and English Song to Debate and Drama.",
      details: [
        { h: "Individual events", items: ["Standup Comedy", "English Poem Recitation", "English Song", "English PowerPoint/Slide Presentation", "English Essay Competition", "Extempore Speech", "Grammar and Vocabulary Competition", "Spelling Bee", "Tongue Twisters Competition", "Creative Writing Competition", "English Literature Quiz Competition", "Language Test (Listening, Reading, Speaking)", "Public Speaking Competition", "Crossword Puzzle and IQ Test"] },
        { h: "Group events", items: ["English Debate Competition", "English Drama Competition"] },
        { h: "Schedule", items: ["Day 1, 24 July 2023", "Day 2, 26 July 2023", "Grand finale: 13 December 2023"] }
      ]
    },
    {
      id: "prologue", videos: ["https://www.youtube.com/watch?v=7UDamE2U6DE"], title: "Inaugural Magazine Fest 2025: PROLOGUE", cat: "publication",
      tagline: "The magic of words and expression.",
      date: "30 June 2025, 12:30 PM", place: "Department of English, Govt. Titumir College",
      desc: "The launch of GTCELC's very first departmental magazine, PROLOGUE: a reflection of our voice, vision and vibrant spirit.",
      details: [
        { h: "Guests", items: ["A.K.M Bazlur Rahman, Associate Professor, Advisor of GTCELC", "Md. Nadimul Haque, Moderator of GTCELC", "A S Al Mohaimin Khan, Co-Moderator of GTCELC"] },
        { h: "Hosts", items: ["Jinan Islam and Nusrat Jahan Chowdhury"] }
      ]
    },
    { id: "orientation-6", videos: ["https://youtu.be/FVHFE4yccwE"], title: "Orientation Program 6.0", cat: "orientation", tagline: "Energy, enthusiasm and unforgettable moments.", date: "", place: "Govt. Titumir College", desc: "Our Orientation Program 6.0 has just come to an end, and it was an incredible experience. The event was filled with energy, enthusiasm and unforgettable moments as so many passionate new members joined us. From start to finish, the atmosphere was vibrant and full of joy, making it a memorable occasion for everyone involved.",
  details: [
    { h: "Guests", items: [
      "Professor Paritosh Mondal, Professor, Department of English",
      "Md. Nadimul Haq, Assistant Professor, Department of English",
      "A S Al Mohaimin Khan, Assistant Professor, Department of English"
    ] },
    { h: "Guest Speakers", items: [
      "MD Al Amin, Former President, Govt. Titumir College English Language Club",
      "MD Safiul Islam Rakib, Former General Secretary, Govt. Titumir College English Language Club"
    ] },
    { h: "Thank you", items: [
      "Their presence added great value and inspiration to the program."
    ] }
  ] },
    { id: "orientation-5", videos: ["https://youtu.be/v4mk6HFlG1o", "https://youtu.be/DWhTBuUzAfE", "https://youtu.be/pp4QHGeelco"], title: "Orientation Program 5.0", cat: "orientation", tagline: "Empowering minds, embracing futures.", date: "", place: "Govt. Titumir College", desc: "We had the privilege of hosting an inspiring Orientation Program for our new members, filled with valuable insights and exciting opportunities. Their words of wisdom and guidance have truly set the stage for a brighter future. From welcoming our new members with flowers to sharing the club's journey and upcoming milestones, it was a day full of motivation and excitement.",
  details: [
    { h: "Chief Guest", items: [
      "Farah Chowdhury Ma'am, Chairperson, English Department"
    ] },
    { h: "Guests", items: [
      "Bajlur Rahman Sir, Former Club Advisor and Former Associate Professor, English Department",
      "Paritosh Mondol Sir, Associate Professor, English Department",
      "Nadimul Haque Sir, Club Moderator and Lecturer, English Department"
    ] },
    { h: "Looking ahead", items: [
      "Here's to a year of learning, growth and collaboration with the English Club family!"
    ] }
  ] },
    { id: "orientation-3", videos: [
    "https://youtu.be/b6oBxYrmAMk",
    "https://www.youtube.com/watch?v=0O-79D0T4WY",
    "https://youtu.be/wzEvj8ihVU0",
    "https://youtu.be/Zk-UdFtQkk0",
    "https://youtu.be/-QAF69TQbMQ",
    "https://youtu.be/3oPJ-amWkaA",
    "https://www.youtube.com/watch?v=kTwHe7Caiqc",
    "https://youtu.be/ntPhDLUFpig",
    "https://youtu.be/zpM-CctOLUA"
  ], title: "3rd Anniversary and Orientation Program", cat: "orientation", highlight: true, tagline: "A celebration with many guests.", date: "5 June 2022", place: "Shaheed Barkat Auditorium, Govt. Titumir College, Dhaka",
  desc: "The 3rd Anniversary Celebration and Orientation Program of GTCELC was organized by the Govt. Titumir College English Language Club. We were honored to welcome distinguished guests and speakers who shared their experience and inspired our new members. Photo credit: Titumir College Photography Club (TCPC).",
  details: [
    { h: "Chief Guest", items: [
      "Professor Talat Sultana, Principal, Govt. Titumir College, Dhaka"
    ] },
    { h: "Special Guests", items: [
      "Professor Md. Mohiuddin, Vice-Principal, Govt. Titumir College, Dhaka",
      "Prof. Saleka Mahmood, Head of English Department, Govt. Titumir College, Dhaka"
    ] },
    { h: "Key-Note Speaker", items: [
      "Iqbal Bahar Zahid (former student of Titumir College), Chairman & Co-founder, SkillUp Bangladesh",
      "Founder & Managing Director, Utv Live",
      "Founder, Entrepreneurship নিজের বলার মতো একটা গল্প Foundation"
    ] },
    { h: "Guest Speakers", items: [
      "S M Abu Nayem Sarker, Assistant Professor, Taiyuan University of Technology, China; Country Representative and Trainer, Ace PTE; IELTS band score 9",
      "Mohammad Aman Ullah, Founder and Chief Organizer, English Olympiad",
      "Muhammad Yeasir, Founder, TESOL Bangladesh & TESOL Corporate; CELTA (University of Cambridge) and MA in English (ELT); ESL Trainer at Prime Minister's Office and NAPD",
      "Akankha Shiqder, Owner, Akankha Academy; Co-Trainer, NAPD; Translator/Interpreter, UNDP",
      "Noore Jannat Meem, CEO & Founder, 1 Minute English with Meem; Spoken English Instructor, 10 Minute School",
      "Rafsan Sabab, Show Host and aspiring Stand-up Comedian; Branding Lead, 10 Minute School"
    ] },
    { h: "Organized by", items: [
      "Govt. Titumir College English Language Club (GTCELC)"
    ] },
    { h: "Thank you", items: [
      "Many thanks to all our guests for making the day unforgettable!"
    ] }
  ]
},
    { id: "anniversary-7", videos: [], title: "7th Anniversary of GTCELC", cat: "anniversary", tagline: "Seven years of Govt. Titumir English Language Club.", date: "10 February 2026", place: "Govt. Titumir College",
  desc: "Celebrating 7 years of Govt. Titumir English Language Club with the honorable presence of Assistant Professor Nadimul Haque Sir, Moderator of GTCELC. We are thankful for his encouragement, guidance and constant support.",
  details: [
    { h: "Guest of Honor", items: [
      "Nadimul Haque Sir, Assistant Professor and Moderator of GTCELC"
    ] },
    { h: "Our Journey", items: [
      "Started on 10 February 2019",
      "Seven years of learning, growth and teamwork"
    ] },
    { h: "Thank you", items: [
      "Thankful for his encouragement, guidance and constant support"
    ] }
  ] },
    { id: "anniversary-6", videos: ["https://youtu.be/RNAajwOnnMM?si=RDH52ruxQbZXoz5M"], title: "6th Anniversary of GTCELC", cat: "anniversary", tagline: "Six years of passion, perseverance and progress.", date: "10 February 2019 to 10 February 2025", place: "Govt. Titumir College",
  desc: "The wait is over, and the moment is here! Relive the incredible highlights of GTCELC's 6th Anniversary celebration through a special documentary video. From inspiring speeches to laughter-filled moments, our event was a true reflection of the passion, growth and unity that defines our club. It is not just a celebration of six years; it is a celebration of every individual who has been part of this journey.",
  details: [
    { h: "Highlights", items: [
      "A special documentary video of the celebration",
      "Inspiring speeches",
      "Laughter-filled moments"
    ] },
    { h: "Our Journey", items: [
      "Started on 10 February 2019",
      "Six years of passion, growth and unity"
    ] },
    { h: "Thank you", items: [
      "Thank you for being part of this remarkable journey. Enjoy the highlights, and stay inspired for the future!"
    ] }
  ] },
  { id: "anniversary-5", title: "5th Anniversary of GTCELC", cat: "anniversary", tagline: "Four years of growth, learning and making a difference.", date: "10 February 2019 to 10 February 2024", place: "Govt. Titumir College", desc: "Celebrated together with the orientation program in February 2024." },
        { id: "anniversary-4", title: "4th Anniversary of GTCELC", cat: "anniversary", tagline: "Four years of growth, learning and making a difference.", date: "10 February 2019 to 10 February 2023", place: "Govt. Titumir College", desc: "Celebrated together with the orientation program in March 2023." },
        { id: "farewell-2025", videos: [], title: "Farewell Program 2025", cat: "farewell",
      tagline: "Our first-ever farewell program.",
      date: "2025", place: "Govt. Titumir College, Dhaka",
      desc: "Today marked a historic moment for GTCELC as we hosted our first-ever farewell program of 2025. We were honored to have our two esteemed founders and former members join us for this special occasion. Our respected teachers graciously awarded them with well-deserved prizes, celebrating their contributions and dedication. It was a day filled with gratitude, nostalgia, and inspiration for all.",
      details: [
        { h: "Chief Guest", items: [
          "A.K.M Bazlur Rahman Sir, Associate Professor, English Department and Advisor of GTCELC"
        ] },
        { h: "Guests", items: [
          "Dr. Paritosh Mondol Sir, Associate Professor, English Department",
          "Ferdousi Sultana Ma'am, Assistant Professor, English Department",
          "A S Al Mohaimin Khan Sir, Lecturer and Co-Moderator, English Department"
        ] },
        { h: "Farewell to", items: [
          "Our two esteemed founders and former members"
        ] },
        { h: "Thank you", items: [
          "A day filled with gratitude, nostalgia, and inspiration for all."
        ] }
      ]
    },
        { id: "farewell-2026", videos: ["https://youtu.be/iOdukxI4t1w?si=zHaWOhu5f7DYKhN5"], title: "Farewell Program 2026", cat: "farewell",
      tagline: "A Journey to Remember: one journey ends, another begins.",
      date: "2026", place: "Govt. Titumir College, Dhaka",
      desc: "And just like that, another beautiful chapter comes to an end. Our heartfelt gratitude goes to our respected teachers and honorable guests for gracing the occasion with their valuable presence, inspiring words, and unwavering support. Your presence made this farewell truly meaningful. Some journeys end, but the memories remain forever.",
      details: [
        { h: "Chief Guest", items: [
          "Professor Farah Chowdhury, Head of the Department, Department of English"
        ] },
        { h: "Special Guests", items: [
          "Professor Paritosh Mondal, Professor, Department of English",
          "Ferdousi Sultana, Associate Professor, Department of English",
          "A S Al Mohaimin Khan, Assistant Professor, Department of English"
        ] },
        { h: "Dignitaries", items: [
          "Md Al Amin, Former President",
          "Md Saiful Islam Rakib, Former General Secretary",
          "Tahamina Najnin Tonny, Former Vice President",
          "Jinan Islam, Former Assistant General Secretary",
          "Fahmida Sultana, Former Debate Secretary"
        ] },
        { h: "Thank you", items: [
          "To every GTCELC member, volunteer, performer, organizer, and well-wisher: thank you for your time, effort, and dedication. This program was possible because of all of you."
        ] }
      ]
    }
  ],
  upcoming: [
    "English Language Carnival",
    "National English Language Festival 3.0",
    "Inter Debate Competition",
    "10-Day Public Speaking Workshop",
    "10-Day Public Writing Workshop",
    "10-Day Public Listening Workshop",
    "10-Day Public Reading Workshop",
    "10-Day English Spoken and Pronunciation Workshop",
    "National and International English Debate Competitions",
    "English Talk Show",
    "Public Session",
    "30 Days English Speaking Challenge"
  ],

  /* ---------- Registration ---------- */
  registration: {
    // REPLACE: paste your Google Apps Script web app URL (see README.md). Leave "" until then.
    scriptUrl: "https://script.google.com/macros/s/AKfycbycJjCR2Y_Fcai2rjIYptH68OHEpvcjnsVg97hDfViAlQ5Gd2c_830K4N_7MCz9Od2rzQ/exec",
    fee: 105, currency: "BDT",
    methods: ["bKash"],
    payNumber: "01756949302",          // REPLACE: your bKash number (personal)
    welcome: "Welcome to the club. Five short steps and you are in.",
    steps: [
      "Read the details and pay the membership fee.",
      "Fill in the form with your transaction number.",
      "Submit.",
      "After you are done with the submission send us a message in our page",
      "We will reply you and gradually add you to our members group"
    ],
    success: "Thanks. We will add you to the group and message you on our Facebook page."
  }
};
