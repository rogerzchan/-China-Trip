// Whole trip overview. Cities without a data file show as "planning".
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.title = "Asia Trip";
window.TRIP.subtitle = "Dec 20, 2026 to Jan 6, 2027";
window.TRIP.people = ["Roger", "Helen", "Kody", "Cindy"];

window.TRIP.route = [
  { id: "taiwan", name: "Taiwan", zh: "台灣", emoji: "🏮", dates: "Dec 22 to 25", who: "Everyone", stay: "MAYERINN, Taipei Main" },
  { id: "shanghai", name: "Shanghai", zh: "上海", emoji: "🌃", dates: "Dec 25 to 29", who: "Everyone", stay: "Century Asia Island Hotel" },
  { id: "foshan", name: "Family time", zh: "佛山 · 福州", emoji: "👵", dates: "Dec 29 to 31", who: "Roger + Helen in Foshan, Kody + Cindy in Fuzhou", stay: "Family organizes" },
  { id: "guangzhou", name: "Guangzhou", zh: "广州", emoji: "🗼", dates: "Jan 1 to 5", who: "Everyone. Day trip to Yingxi Fenglin on Jan 4", stay: "The Protons Guangzhou (Jan 1 to 4)" },
];

window.TRIP.flights = [
  { when: "Sun Dec 20, 20:20", code: "AC 125", route: "Toronto T1 → Vancouver", who: "All" },
  { when: "Mon Dec 21, 01:35", code: "CI 31", route: "Vancouver → Taipei T2, lands Tue Dec 22 05:40", who: "All" },
  { when: "Fri Dec 25, 16:35", code: "CI 503", route: "Taipei T2 → Shanghai Pudong T1, lands 18:35", who: "All" },
  { when: "Tue Dec 29, 16:35", code: "HO 1867", route: "Shanghai Hongqiao → Guangzhou Baiyun, lands 19:05", who: "Roger, Helen" },
  { when: "Tue Dec 29, 19:00", code: "To confirm", route: "Shanghai → Fuzhou", who: "Kody, Cindy" },
  { when: "Fri Jan 1, lands 17:10", code: "To confirm", route: "Fuzhou → Guangzhou", who: "Kody, Cindy" },
  { when: "Tue Jan 5, 17:30", code: "CI 522 · CI 32 · WS 736", route: "Guangzhou T2 → Taipei → Vancouver → Toronto T3, lands Jan 6 05:45", who: "All" },
];

window.TRIP.gaps = [
  "Kody + Cindy: which Shanghai airport for the 19:00 Fuzhou flight?",
  "Jan 4 night: pick a 24 hour spa from the Guangzhou Jan 4 dropdown, then call about sleeping over and suitcases",
];
