// Family time: Tue Dec 29 to Thu Dec 31. Family organizes the days.
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.cities.foshan = {
  id: "foshan",
  name: "Family time",
  zh: "佛山 · 福州",
  dates: "Dec 29 to 31",
  tz: "Asia/Shanghai",
  emoji: "👵",
  accent: "#b5651d",
  mapsApp: "amap",
  amapCity: "佛山",
  metroWord: "Metro",
  lines: {},
  legend: [],

  split: [
    { who: "Roger + Helen", where: "Foshan 佛山", text: "With grandparents. Fly Shanghai Hongqiao → Guangzhou Baiyun (HO 1867, lands 19:05 on Dec 29), then to Foshan. To Guangzhou on Jan 1." },
    { who: "Kody + Cindy", where: "Fuzhou 福州", text: "Family time in Fuzhou. Fly Shanghai → Fuzhou at 19:00 on Dec 29. Land in Guangzhou at 17:10 on Jan 1." },
  ],

  places: {
    can: { name: "Guangzhou Baiyun Airport", zh: "广州白云国际机场", emoji: "✈️", blurb: "Roger and Helen land here from Shanghai.", maps: "广州白云国际机场", ll: [23.3863, 113.30227] },
  },

  days: [
    {
      n: 1, date: "2026-12-29", label: "Tue Dec 29", title: "Split up: Foshan + Fuzhou",
      vibe: "Family time. The family organizes.",
      highlights: [],
      tips: [],
      schedule: [
        { t: "19:05", title: "Roger + Helen land at Baiyun", place: "can", note: "Then to Foshan. Family organizes." },
        { t: "19:00", title: "Kody + Cindy fly to Fuzhou", note: "Family organizes." },
      ],
    },
    {
      n: 2, date: "2026-12-30", label: "Wed Dec 30", title: "Family time",
      vibe: "The family organizes.",
      highlights: [],
      tips: [],
      schedule: [
        { t: "All day", title: "Family time", note: "Roger + Helen in Foshan, Kody + Cindy in Fuzhou. Family organizes." },
      ],
    },
    {
      n: 3, date: "2026-12-31", label: "Thu Dec 31", title: "New Year's Eve with family",
      vibe: "Family time. The family organizes.",
      highlights: [],
      tips: [],
      schedule: [
        { t: "All day", title: "Family time + New Year's Eve", note: "Family organizes." },
        { t: "Jan 1", title: "Everyone to Guangzhou", note: "Roger + Helen in the morning, Kody + Cindy land 17:10. See the Guangzhou tab." },
      ],
    },
  ],
};
