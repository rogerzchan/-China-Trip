// Whole trip overview. Cities without a data file show as "planning".
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.title = "Asia Trip";
window.TRIP.subtitle = "Dec 20, 2026 to Jan 6, 2027";
window.TRIP.people = ["Roger", "Helen", "Kody", "Cindy"];

window.TRIP.route = [
  { id: "taiwan", name: "Taiwan", zh: "台灣", emoji: "🏮", dates: "Dec 22 to 25", who: "Everyone", stay: "Hotel Cloud Zhongshan" },
  { id: "shanghai", name: "Shanghai", zh: "上海", emoji: "🌃", dates: "Dec 25 to 29", who: "Everyone", stay: "Century Asia Island Hotel" },
  { id: "foshan", name: "Family time", zh: "佛山 · 福州", emoji: "👵", dates: "Dec 29 to 31", who: "Roger + Helen in Foshan, Kody + Cindy in Fuzhou", stay: "Family organizes" },
  { id: "guangzhou", name: "Guangzhou", zh: "广州", emoji: "🗼", dates: "Dec 31 to Jan 5", who: "Everyone. Day trip to Yingxi Fenglin on Jan 2", stay: "The Protons Guangzhou (Jan 1 to 4)" },
];

window.TRIP.flights = [
  { when: "Sun Dec 20, 20:20", code: "AC 125", route: "Toronto T1 → Vancouver", who: "All" },
  { when: "Mon Dec 21, 01:35", code: "CI 31", route: "Vancouver → Taipei T2, lands Tue Dec 22 05:40", who: "All" },
  { when: "Fri Dec 25, 16:35", code: "CI 503", route: "Taipei T2 → Shanghai Pudong T1, lands 18:35", who: "All" },
  { when: "Tue Dec 29, 16:35", code: "HO 1867", route: "Shanghai Hongqiao → Guangzhou Baiyun, lands 19:05", who: "Roger, Helen" },
  { when: "Tue Jan 5, 17:30", code: "CI 522 · CI 32 · WS 736", route: "Guangzhou T2 → Taipei → Vancouver → Toronto T3, lands Jan 6 05:45", who: "All" },
];

window.TRIP.gaps = [
  "Kody + Cindy: Shanghai → Fuzhou transport on Dec 29",
  "Dec 31 night (New Year's Eve): Guangzhou hotel starts Jan 1",
  "Jan 4 night: Guangzhou hotel ends Jan 4, flight is Jan 5 (24 hour spa night?)",
];
