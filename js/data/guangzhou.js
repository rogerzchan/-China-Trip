// Guangzhou: Thu Dec 31, 2026 to Tue Jan 5, 2027. No Shenzhen. Day trip to Yingxi Fenglin on Jan 2.
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.cities.guangzhou = {
  id: "guangzhou",
  name: "Guangzhou",
  zh: "广州",
  dates: "Dec 31 to Jan 5",
  tz: "Asia/Shanghai",
  emoji: "🗼",
  accent: "#0f8a6c",
  mapsApp: "amap",
  amapCity: "广州",
  metroWord: "Metro",
  legend: ["1", "3", "6", "8"],
  lines: {
    "1": { name: "Line 1", color: "#f3d03e", dark: true },
    "2": { name: "Line 2", color: "#00629b" },
    "3": { name: "Line 3", color: "#eca154", dark: true },
    "5": { name: "Line 5", color: "#c5003e" },
    "6": { name: "Line 6", color: "#80225f" },
    "7": { name: "Line 7", color: "#97d700", dark: true },
    "8": { name: "Line 8", color: "#008c95" },
    "T": { name: "Train", color: "#1d1d1f" },
  },

  hotel: {
    name: "The Protons Guangzhou",
    zh: "璞頓 the PROTONS（廣州塔琶洲會展店）",
    address: "广州市海珠区琶洲大道78号",
    addressEn: "78 Pazhou Ave, Haizhu District, Guangzhou",
    nearest: "Modiesha 磨碟沙 (Line 8), about 10 min walk. Canton Tower and Party Pier are a short Didi away",
    notes: "Jan 1 to 4. 2 suites. Breakfast included Jan 2, 3 and 4. Check in from 15:00, check out by 12:00.",
  },

  flights: [
    { label: "Leave", code: "CI 522", when: "Tue Jan 5, 17:30", route: "Guangzhou Baiyun T2 → Taipei, then CI 32 → Vancouver, WS 736 → Toronto (lands Jan 6, 05:45)" },
  ],

  essentials: [
    { icon: "📱", title: "Alipay + WeChat Pay", text: "Same as Shanghai. Alipay's metro QR code works in Guangzhou too: search 'Guangzhou Metro' in Alipay." },
    { icon: "🚕", title: "Didi is cheap here", text: "Often easier than the metro from Pazhou. 📋 Copy puts the Chinese name on your clipboard for Didi." },
    { icon: "💵", title: "Wholesale malls", text: "Bring some cash and haggle at apM and the leather malls. Prices on the first floor are usually the worst." },
    { icon: "🎆", title: "New Year's Eve", text: "Huge crowds by the river and Canton Tower. Metro stations near the tower can close for crowd control, so plan to walk or Didi." },
  ],

  cut: [
    { name: "Shenzhen", why: "Not going. The day trip to Yingxi Fenglin takes that day" },
    { name: "Sunac Snow Park", why: "From your first list. It's far out in Huadu, so it's off the plan unless you want it" },
  ],

  decide: [
    "Dec 31 night: where is everyone sleeping? The Protons starts Jan 1",
    "Jan 4 night: The Protons ends Jan 4. Is that the 24 hour spa night? Which spa?",
    "Kody + Cindy: Fuzhou → Guangzhou on Dec 31, what time do you land?",
    "New Year's Eve: Party Pier (bars, near the hotel) or the Canton Tower riverside crowd?",
    "Addresses for: Kimbo Fashion City, Kairong, Huimei, Kano, Nonradical mens, the DJI store",
  ],

  places: {
    hotel: { name: "The Protons Guangzhou", zh: "璞頓 广州塔琶洲会展店", emoji: "🏨", blurb: "Home base Jan 1 to 4, in Pazhou by the river.", maps: "广州市海珠区琶洲大道78号", address: "广州市海珠区琶洲大道78号", ll: [23.1046, 113.33] },
    yongqingfang: { name: "Yongqingfang", zh: "永庆坊", emoji: "🏮", blurb: "Old Guangzhou: arcade buildings, little shops, garden restaurants. Influencers in traditional costumes taking photos everywhere.", maps: "永庆坊", ll: [23.1175, 113.2329] },
    lychee: { name: "Lychee Bay", zh: "荔枝湾涌", emoji: "🛶", blurb: "Canal next to Yongqingfang, pretty at night.", maps: "荔枝湾涌", ll: [23.1235, 113.232] },
    partypier: { name: "Party Pier", zh: "珠江琶醍", emoji: "🍻", blurb: "Riverside strip of bars, restaurants and markets with Canton Tower views. Free, open all day. Right by your hotel.", maps: "珠江琶醍", ll: [23.11043, 113.33423] },
    dongshankou: { name: "Dongshankou", zh: "东山口", emoji: "🛍️", blurb: "Shopping street of old villas turned into Chinese brand stores and cafes.", maps: "东山口 广州", ll: [23.12709, 113.29109] },
    taotaoju: { name: "Taotaoju dim sum", zh: "陶陶居 北京路", emoji: "🥟", blurb: "Classic dim sum, with the red thing Cindy likes. Yuehai Yangzhonghui, 168 Beijing Rd.", maps: "陶陶居 北京路", address: "广州市越秀区北京路168号 越海仰忠汇", ll: [23.1265, 113.2686] },
    beijingrd: { name: "Beijing Road", zh: "北京路步行街", emoji: "🛍️", blurb: "The Times Square of Guangzhou. Best after 15:00.", maps: "北京路步行街", ll: [23.1253, 113.2685] },
    gaodi: { name: "Gaodi Street", zh: "高第街", emoji: "👟", blurb: "Old street known for shoes, right off Beijing Road.", maps: "高第街", ll: [23.12134, 113.26156] },
    dafo: { name: "Dafo Temple at night", zh: "大佛寺", emoji: "🛕", blurb: "1000 year old temple that looks like the bathhouse from Spirited Away when it's lit up at night. Free.", maps: "大佛寺 广州", ll: [23.12493, 113.26265] },
    cruise: { name: "Pearl River night cruise", zh: "珠江夜游 天字码头", emoji: "🛳️", blurb: "About an hour on the river past the lit up bridges and Canton Tower. Around $11. Professional photographers work the riverfront.", maps: "天字码头", ll: [23.11782, 113.26703] },
    gzsouth: { name: "Guangzhou South Station", zh: "广州南站", emoji: "🚄", blurb: "High speed trains to Yingde West.", maps: "广州南站", ll: [22.99141, 113.26404] },
    yingxi: { name: "Yingxi Fenglin day trip", zh: "英西峰林", emoji: "⛰️", blurb: "The 10 km scooter loop through karst peaks from the video. Full plan, map and photos are in the day trip PDF.", maps: "英德芸居度假酒店", ll: [24.2068, 112.8989] },
    baiyunleather: { name: "Baiyun Leather Mall", zh: "白云世界皮具贸易中心", emoji: "👜", blurb: "Bags. Don't shop the 1st floor (lower quality). Go to 2nd and 3rd, and ask: the good items are in the back rooms, not on display.", maps: "白云世界皮具贸易中心", ll: [23.162, 113.26] },
    baima: { name: "apM + Baima", zh: "apM · 白马服装市场", emoji: "🧥", blurb: "apM is like P Mall, where you can haggle. Nos. 26 to 28 Zhanqian 1st St, next to Baima Clothing Market, near Guangzhou Railway Station.", maps: "站前一横路26号", address: "广州市站前路站前一横路26-28号", ll: [23.1478, 113.2505] },
    kimbo: { name: "Kimbo Fashion City", zh: "Kimbo", emoji: "🕶️", blurb: "Clothes, shoes, jewelry, bags. Closes at 19:00. Start at B1 (the best stuff) and work up to 3F. Gate 2 for sunglasses. Need the address.", maps: "Kimbo Fashion City 广州" },
    baiyunmtn: { name: "Baiyun Mountain summit", zh: "白云山", emoji: "🌄", blurb: "Night views over the city. ¥5, open 06:00 to 22:00. Take the bus up from the Yuntai Garden terminal.", maps: "白云山 云台花园", ll: [23.15656, 113.28784] },
    grandview: { name: "Grandview Mall", zh: "正佳广场", emoji: "🎢", blurb: "Huge mall with an indoor amusement park feel. 228 Tianhe Rd. Line 1 Tiyu Zhongxin, exit A.", maps: "正佳广场", ll: [23.13464, 113.3216] },
    tiyuxilu: { name: "Tiyu Xilu", zh: "体育西路", emoji: "🏙️", blurb: "Tianhe's shopping and food hub around the metro station.", maps: "体育西路 广州", ll: [23.13381, 113.31652] },
    huacheng: { name: "Huacheng Square", zh: "花城广场", emoji: "🌆", blurb: "The big central plaza between the skyscrapers. Lots of locals out walking.", maps: "花城广场", ll: [23.12253, 113.31898] },
    cantontower: { name: "Canton Tower + bubble tram", zh: "广州塔 摩天轮", emoji: "🗼", blurb: "The bubble tram ride runs around the top of the tower, from about $21. Go for sunset and the lights.", maps: "广州塔", ll: [23.10901, 113.31915] },
    can: { name: "Baiyun Airport T2", zh: "广州白云国际机场 T2", emoji: "✈️", blurb: "CI 522 to Taipei at 17:30.", maps: "广州白云国际机场 2号航站楼", ll: [23.3863, 113.30227] },
  },

  days: [
    {
      n: 1, date: "2026-12-31", label: "Thu Dec 31", title: "Yongqingfang → New Year's Eve",
      vibe: "Everyone meets up in old Guangzhou, then counts down to 2027 by the river.",
      highlights: ["yongqingfang", "lychee", "partypier", "cantontower"],
      tips: [
        "Where you sleep tonight isn't booked yet. The Protons starts Jan 1.",
        "Metro stations near Canton Tower can close on New Year's Eve. Plan to walk or Didi.",
      ],
      schedule: [
        { t: "Afternoon", title: "Everyone gets to Guangzhou", note: "Roger + Helen from Foshan (Didi about 1 hour, or the Guangfo metro). Kody + Cindy fly in from Fuzhou." },
        { t: "16:00", end: "18:00", title: "Yongqingfang + Lychee Bay", place: "yongqingfang", also: ["lychee"], go: [{ line: "1", text: "or Line 6 to Huangsha, exit B" }, { walk: "About 570 m" }] },
        { t: "18:00", end: "19:30", meal: "Dinner", area: "around Yongqingfang", food: [
          { name: "Fei Da Chu", zh: "费大厨辣椒炒肉", what: "From your list. Hunan chain famous for chili fried pork.", maps: "费大厨辣椒炒肉" },
          { name: "Hen Jiu Yi Qian skewers", zh: "很久以前羊肉串", what: "From your list. Skewers and big beers.", maps: "很久以前羊肉串" },
        ] },
        { t: "20:30", end: "00:30", title: "New Year's Eve countdown", place: "partypier", also: ["cantontower"], note: "Party Pier has bars and Canton Tower views across the water. Or join the big crowd on the Canton Tower riverside.", go: [{ taxi: "Didi about 30 min. Go early, roads close later" }] },
      ],
    },
    {
      n: 2, date: "2027-01-01", label: "Fri Jan 1", title: "Dongshankou → Beijing Rd → river at night",
      vibe: "New Year's Day: slow start, Chinese brands, dim sum, the Spirited Away temple and the river cruise.",
      highlights: ["dongshankou", "taotaoju", "beijingrd", "gaodi", "dafo", "cruise"],
      tips: [
        "Beijing Road is best after 15:00.",
        "Drop your bags at The Protons in the morning. Check in is from 15:00.",
      ],
      schedule: [
        { t: "10:30", title: "Drop bags at The Protons", place: "hotel", note: "Check in properly tonight." },
        { t: "11:30", title: "To Dongshankou", go: [{ line: "8", text: "Modiesha → Kecun, 1 stop" }, { line: "3", text: "Kecun → Tiyu Xilu, 3 stops" }, { line: "1", text: "Tiyu Xilu → Dongshankou, 2 stops" }, { taxi: "Or Didi about 20 min" }] },
        { t: "12:00", end: "13:30", title: "Dongshankou brand shopping", place: "dongshankou", foodLabel: "Chinese brands from your list", foodIcon: "🛍️", food: [
          { name: "Mason Prince", zh: "Mason Prince", what: "Chinese brand.", maps: "Mason Prince 东山口" },
          { name: "Old Order", zh: "Old Order", what: "Chinese brand.", maps: "Old Order 东山口" },
          { name: "Beer Bro", zh: "Beer Bro", what: "Chinese brand.", maps: "Beer Bro 东山口" },
          { name: "MoroMoro", zh: "MoroMoro", what: "Chinese brand.", maps: "MoroMoro 东山口" },
          { name: "LostCtrl", zh: "LostCtrl", what: "Chinese brand.", maps: "LostCtrl 东山口" },
          { name: "MEDM", zh: "MEDM", what: "Chinese brand.", maps: "MEDM 东山口" },
          { name: "Puki Puki", zh: "Puki Puki", what: "Chinese brand.", maps: "Puki Puki 东山口" },
          { name: "A Famous Club", zh: "A Famous Club", what: "Chinese brand.", maps: "A Famous Club 东山口" },
          { name: "FPA Store", zh: "FPA", what: "Chinese brand.", maps: "FPA 东山口" },
        ] },
        { t: "13:30", title: "To Beijing Road", go: [{ line: "6", text: "Dongshankou → Beijing Rd, 3 stops" }] },
        { t: "14:00", end: "15:15", meal: "Lunch", area: "on Beijing Road", food: [
          { name: "Taotaoju", zh: "陶陶居 北京路", what: "From your list. Dim sum, and the red thing Cindy likes. Yuehai Yangzhonghui, 168 Beijing Rd.", maps: "陶陶居 北京路" },
        ], also: ["taotaoju"] },
        { t: "15:15", end: "17:30", title: "Beijing Road + Gaodi Street", place: "beijingrd", also: ["gaodi"], note: "Gaodi Street for shoes." },
        { t: "18:00", end: "19:15", meal: "Dinner", area: "near Beijing Road", food: [
          { name: "Fei Da Chu", zh: "费大厨辣椒炒肉", what: "From your list, if you didn't go last night.", maps: "费大厨辣椒炒肉 北京路" },
          { name: "Hen Jiu Yi Qian skewers", zh: "很久以前羊肉串", what: "From your list.", maps: "很久以前羊肉串 北京路" },
        ] },
        { t: "19:15", end: "20:00", title: "Dafo Temple at night", place: "dafo", go: [{ walk: "5 min from Beijing Road" }] },
        { t: "20:30", end: "21:30", title: "Pearl River night cruise", place: "cruise", go: [{ walk: "About 10 min to Tianzi Pier" }] },
        { t: "22:00", title: "Home, check in", place: "hotel", go: [{ taxi: "Didi about 20 min" }] },
      ],
    },
    {
      n: 3, date: "2027-01-02", label: "Sat Jan 2", title: "Day trip: Yingxi Fenglin",
      plan: { title: "Yingxi Fenglin day trip plan", pdf: "docs/yingxi-day-trip.pdf", pages: [1, 2, 3, 4, 5, 6, 7].map((n) => `docs/yingxi/page-${n}.jpg`) },
      vibe: "The karst peaks and scooter loop from the video. Out at 8:00, back around 20:00.",
      highlights: ["yingxi", "gzsouth"],
      tips: [
        "Book both trains ahead (Guangzhou South ↔ Yingde West). Both tickets should say 广州南.",
        "Get the morning Didi driver's WeChat and book them for the 17:15 pickup.",
      ],
      schedule: [
        { t: "07:30", title: "Quick hotel breakfast", place: "hotel", note: "Included." },
        { t: "08:00", title: "Didi to Guangzhou South", place: "gzsouth", go: [{ taxi: "About 35 min, roughly ¥60 to 80" }], link: { label: "📄 Open the day trip plan", href: "#/guangzhou/3/plan" } },
        { t: "09:00", title: "Train to Yingde West", go: [{ line: "T", text: "广州南 → 英德西, 30 to 40 min" }] },
        { t: "09:45", title: "Didi to the loop start", note: "英德芸居度假酒店, 40 to 50 min. Book it while still on the train." },
        { t: "10:45", end: "14:00", title: "Scooter loop through the peaks", place: "yingxi", note: "Rent scooters at the hotel door, turn right. Every stop is in the PDF.", link: { label: "📄 Loop map + stops", href: "#/guangzhou/3/plan?page=3" } },
        { t: "14:00", end: "15:00", meal: "Lunch", area: "at the loop start", food: [
          { name: "Bao Ma Chicken Pot", zh: "宝妈鸡煲", what: "From the video. Near the hotel where the loop ends.", maps: "宝妈鸡煲 英德" },
        ] },
        { t: "15:00", end: "17:15", title: "Free time and sunset", note: "Coffee, photos, or ride back to a favourite spot." },
        { t: "17:15", title: "Didi back to Yingde West" },
        { t: "18:30", title: "Train back", go: [{ line: "T", text: "英德西 → 广州南" }] },
        { t: "19:15", title: "Didi to Party Pier for dinner", place: "partypier", go: [{ taxi: "About 35 min" }] },
        { t: "21:00", title: "Home", place: "hotel", go: [{ walk: "Short walk or Didi" }] },
      ],
    },
    {
      n: 4, date: "2027-01-03", label: "Sun Jan 3", title: "Wholesale day → Baiyun Mountain",
      vibe: "Bags, clothes and haggling around Guangzhou Railway Station, then night views from the mountain.",
      highlights: ["baiyunleather", "baima", "kimbo", "baiyunmtn"],
      tips: [
        "Kimbo closes at 19:00, so don't leave it to last.",
        "Bring cash and haggle. Skip the 1st floors.",
      ],
      schedule: [
        { t: "08:30", title: "Hotel breakfast", place: "hotel", note: "Included." },
        { t: "09:30", title: "To Baiyun Leather Mall", go: [{ taxi: "Didi about 30 min" }] },
        { t: "10:00", end: "12:00", title: "Baiyun Leather Mall", place: "baiyunleather", note: "2nd and 3rd floors. Ask about the back rooms." },
        { t: "12:00", end: "13:00", meal: "Lunch", area: "around Guangzhou Railway Station" },
        { t: "13:00", end: "15:00", title: "apM + Baima", place: "baima", note: "Haggle at apM." },
        { t: "15:00", end: "17:00", title: "Kimbo Fashion City", place: "kimbo", note: "Start at B1, Gate 2 for sunglasses. Closes 19:00." },
        { t: "17:30", end: "20:00", title: "Baiyun Mountain summit", place: "baiyunmtn", note: "Sunset is around 18:00, then the city lights.", go: [{ taxi: "Didi to the Yuntai Garden terminal, then the bus up" }] },
        { t: "20:00", end: "21:30", meal: "Dinner", area: "on the way home", food: [
          { name: "Hen Jiu Yi Qian skewers", zh: "很久以前羊肉串", what: "From your list.", maps: "很久以前羊肉串" },
          { name: "Fei Da Chu", zh: "费大厨辣椒炒肉", what: "From your list.", maps: "费大厨辣椒炒肉" },
        ] },
        { t: "21:30", title: "Home", place: "hotel" },
      ],
    },
    {
      n: 5, date: "2027-01-04", label: "Mon Jan 4", title: "Tianhe → Canton Tower → Party Pier → spa",
      vibe: "Malls in Tianhe, the tower at sunset, the riverside, then the 24 hour spa on the last night.",
      highlights: ["tiyuxilu", "grandview", "huacheng", "cantontower", "partypier"],
      tips: [
        "Check out by 12:00 and leave the bags with the front desk.",
        "Book the Canton Tower bubble tram ahead for a sunset slot.",
      ],
      schedule: [
        { t: "08:30", title: "Hotel breakfast", place: "hotel", note: "Included." },
        { t: "10:30", title: "Check out, leave bags at the front desk", place: "hotel" },
        { t: "10:45", title: "To Tianhe", go: [{ line: "8", text: "Modiesha → Kecun, 1 stop" }, { line: "3", text: "Kecun → Tiyu Xilu, 3 stops" }] },
        { t: "11:15", end: "14:00", title: "Tiyu Xilu + Grandview Mall", place: "grandview", also: ["tiyuxilu"], note: "Eat lunch in the mall." },
        { t: "14:00", end: "15:00", title: "Huacheng Square", place: "huacheng", go: [{ walk: "About 15 min south" }] },
        { t: "15:00", end: "16:30", title: "Free time", note: "Kano, Nonradical or the DJI store if they're nearby (need addresses), or a coffee." },
        { t: "16:30", end: "18:30", title: "Canton Tower + bubble tram", place: "cantontower", note: "Sunset around 18:00.", go: [{ walk: "Across the river from Huacheng Square, or Didi 10 min" }] },
        { t: "19:00", end: "20:30", meal: "Dinner", area: "at Party Pier", food: [
          { name: "Party Pier restaurants", zh: "珠江琶醍", what: "Lots of riverside restaurants and bars.", maps: "珠江琶醍" },
        ] },
        { t: "20:30", end: "22:00", title: "Party Pier at night", place: "partypier" },
        { t: "22:00", title: "Pick up bags, then the 24 hour spa", place: "hotel", note: "Which spa is still to decide." },
      ],
    },
    {
      n: 6, date: "2027-01-05", label: "Tue Jan 5", title: "Fly home",
      vibe: "Slow morning, last dim sum, airport by 14:30.",
      highlights: ["can"],
      tips: [
        "International flight: be at T2 by 14:30 for the 17:30 departure.",
      ],
      schedule: [
        { t: "Morning", title: "Wake up at the spa, last dim sum", note: "Taotaoju has branches all over the city." },
        { t: "13:30", title: "To Baiyun Airport T2", place: "can", go: [{ taxi: "Didi about 50 to 60 min" }] },
        { t: "14:30", title: "Check in, security, immigration", place: "can" },
        { t: "17:30", title: "CI 522 → Taipei → Vancouver → Toronto", note: "Lands Toronto T3 on Jan 6 at 05:45." },
      ],
    },
  ],
};
