// Shanghai: Fri Dec 25 to Tue Dec 29, 2026
// Photos: photos/shanghai/<place-id>-1.jpg ... -4.jpg

window.TRIP = window.TRIP || { cities: {} };

window.TRIP.cities.shanghai = {
  id: "shanghai",
  name: "Shanghai",
  zh: "上海",
  dates: "Dec 25 to 29",
  tz: "Asia/Shanghai",
  emoji: "🌃",
  accent: "#2f5fb3",
  mapsApp: "amap",
  amapCity: "上海",
  metroWord: "Metro",
  legend: ["1", "2", "7", "10"],
  lines: {
    "1": { name: "Line 1", color: "#e4002b" },
    "2": { name: "Line 2", color: "#97d700", dark: true },
    "7": { name: "Line 7", color: "#ff6900" },
    "8": { name: "Line 8", color: "#0094d8" },
    "10": { name: "Line 10", color: "#c1a7e2", dark: true },
    "13": { name: "Line 13", color: "#ef95cf", dark: true },
  },

  hotel: {
    name: "Century Asia Island Hotel",
    zh: "世纪亚岛酒店",
    address: "上海市黄浦区广东路500号",
    addressEn: "500 Guangdong Rd, Huangpu District, Shanghai",
    nearest: "East Nanjing Rd 南京东路 (Lines 2, 10), 550 m. People's Square 人民广场 (Lines 1, 2, 8), 670 m",
    notes: "2 rooms. No breakfast included. Check in from 14:00, check out by 12:00.",
  },

  flights: [
    { label: "Arrive", code: "CI 503", when: "Fri Dec 25, 18:35", route: "Taipei → Shanghai Pudong T1" },
    { label: "Leave", code: "HO 1867", when: "Tue Dec 29, 16:35", route: "Hongqiao T2 → Guangzhou (Roger, Helen). Kody + Cindy fly to Fuzhou at 19:00" },
  ],

  essentials: [
    { icon: "📱", title: "Alipay + WeChat Pay", text: "Pay for everything with these. Alipay charges 3% on foreign card payments over ¥200." },
    { icon: "🚇", title: "Metro by QR code", text: "In Alipay, search 'Shanghai Metro' to get a ride QR code. Scan it at the gates, no ticket needed." },
    { icon: "🗺️", title: "Amap 高德地图", text: "Google Maps doesn't work well in China. Directions here open Apple Maps (it uses Amap data in China). Each place also has an Amap button." },
    { icon: "🚕", title: "Didi", text: "Inside Alipay. Book a 6 seater (商务车) when all 4 of you have bags. 📋 Copy copies the Chinese name to paste in." },
    { icon: "📶", title: "eSIM, no VPN", text: "A Trip.com eSIM routes abroad, so Google and Instagram work without a VPN." },
    { icon: "🔎", title: "Rednote + Dianping", text: "Rednote 小红书 to find places, Dianping 大众点评 for reviews and spa or beauty coupons. Taobao for shopping." },
  ],

  cut: [
    { name: "Shanghai Tower + IFC Mall", why: "Taken out (Helen's notes)" },
    { name: "Huangpu River cruise", why: "Replaced by the ferry across the river on Day 1 (Helen's notes)" },
    { name: "Wukang Building", why: "Your note: not worth going. Wukang Road the street is still on Day 3" },
    { name: "1000 Trees", why: "Your note: seems boring" },
    { name: "13 De Marzo bear cafe", why: "Your note: gimmicky" },
    { name: "Zhujiajiao, Hangzhou, Suzhou", why: "No free day for a day trip unless one Shanghai day goes" },
  ],

  decide: [
    "Day trip (Hangzhou or Suzhou) instead of Mon Dec 28, or stay in Shanghai?",
    "Kody + Cindy's 19:00 flight to Fuzhou on Dec 29: which airport, Hongqiao or Pudong?",
    "INS Land: Saturday only, or Friday (Christmas) too?",
    "Mr. Gelato: the closest branch is The River Mall in the Expo area, out of the way. Skip, or make a trip for it?",
    "Liyuan Road: what's the stop there? It's next to Tianzifang, so it's in the plan as a walk for now",
  ],

  places: {
    pvg: { name: "Pudong Airport T1", zh: "浦东国际机场 1号航站楼", emoji: "✈️", blurb: "Where you land from Taipei.", maps: "浦东国际机场T1航站楼", ll: [31.1505, 121.8045] },
    hotel: { name: "Century Asia Island Hotel", zh: "世纪亚岛酒店", emoji: "🏨", blurb: "Home base for 4 nights, between People's Square and East Nanjing Road.", maps: "世纪亚岛酒店", address: "上海市黄浦区广东路500号", ll: [31.2345, 121.48] },
    nanjingroad: { name: "Nanjing Road", zh: "南京东路步行街", emoji: "🛍️", blurb: "The Times Square of Shanghai. Best in the evening when the neon is on. Focus on the pedestrian stretch.", maps: "南京东路步行街", ll: [31.23768, 121.4753] },
    huawei: { name: "Huawei flagship", zh: "华为旗舰店 南京东路", emoji: "📱", blurb: "The biggest Huawei store, on Nanjing Road. Kody's stop.", maps: "华为旗舰店 南京东路", ll: [31.23951, 121.48071] },
    bund: { name: "The Bund", zh: "外滩", emoji: "🌃", blurb: "The riverside promenade facing the Pudong skyline. The iconic view is at night.", maps: "外滩观景平台", ll: [31.23534, 121.48763] },
    yugarden: { name: "Yu Garden", zh: "豫园", emoji: "🏯", blurb: "Classical garden plus a bazaar of shops and food. Go early to beat the crowds. About 10 min from the Bund.", maps: "豫园", ll: [31.22893, 121.48798] },
    nanxiang: { name: "Nanxiang Steamed Bun", zh: "南翔馒头店", emoji: "🥟", blurb: "The famous soup dumpling shop inside the Yu Garden bazaar.", maps: "南翔馒头店 豫园", ll: [31.2273, 121.492] },
    xintiandi: { name: "Xintiandi", zh: "新天地", emoji: "🍸", blurb: "Upscale district of old stone houses, designer shops and restaurants. Like Yorkville.", maps: "上海新天地", ll: [31.22193, 121.47044] },
    wuyouxian: { name: "Wu You Xian", zh: "茂名南路7号", emoji: "🍽️", blurb: "Restaurant from your list. Room 103, No. 7 Maoming South Rd.", maps: "茂名南路7号", address: "上海市黄浦区茂名南路7号103室", ll: [31.2245, 121.4588] },
    tianzifang: { name: "Tianzifang", zh: "田子坊", emoji: "🧭", blurb: "Smaller, more local lanes of cafes and little boutiques. Wander around.", maps: "田子坊", ll: [31.21034, 121.4641] },
    cruise: { name: "Huangpu River night cruise", zh: "黄浦江游船", emoji: "🛳️", blurb: "45 to 60 min on the river past the Bund and Pudong lights. About ¥100.", maps: "十六铺码头", ll: [31.22756, 121.4963] },
    insland: { name: "INS Land", zh: "INS新乐园", emoji: "🪩", blurb: "The 7 floor club complex. Friday and Saturday are peak.", maps: "INS新乐园 复兴公园", ll: [31.21866, 121.46465] },
    jingan: { name: "Jing'an Temple", zh: "静安寺", emoji: "🛕", blurb: "Golden Buddhist temple among the skyscrapers. Throw a coin at the big wishing urn in the middle.", maps: "静安寺", ll: [31.22521, 121.44079] },
    lvship: { name: "The Louis (LV ship)", zh: "路易号 张园", emoji: "🚢", blurb: "Louis Vuitton's giant ship shaped store at Zhangyuan.", maps: "路易号 张园", ll: [31.2298, 121.4597] },
    roastery: { name: "Starbucks Reserve Roastery", zh: "星巴克臻选上海烘焙工坊", emoji: "☕", blurb: "The huge flagship roastery near the LV ship.", maps: "星巴克臻选上海烘焙工坊", ll: [31.23253, 121.45806] },
    wujiang: { name: "Wujiang Road", zh: "吴江路", emoji: "🍢", blurb: "Busy food and shopping lane right by West Nanjing Road station.", maps: "吴江路 上海", ll: [31.23171, 121.45577] },
    anfu: { name: "Anfu Road", zh: "安福路", emoji: "👜", blurb: "Trendy shopping street. Harmay, cafes, local designer shops.", maps: "安福路 上海", ll: [31.21665, 121.44227] },
    wukang: { name: "Wukang Road", zh: "武康路", emoji: "🌳", blurb: "Leafy old French Concession street that runs into Anfu Road.", maps: "武康路 上海", ll: [31.20626, 121.43373] },
    northbund: { name: "Night ferry across the river", zh: "金陵东路轮渡站", emoji: "⛴️", blurb: "The local ferry from Jinling East Rd across the Huangpu, for night views from the water. Costs a couple of yuan.", maps: "金陵东路轮渡站", ll: [31.23175, 121.49245] },
    shanghaitower: { name: "Shanghai Tower", zh: "上海中心大厦", emoji: "🏙️", blurb: "China's tallest building. Observation decks up top, plus shops and dining.", maps: "上海中心大厦", ll: [31.23565, 121.50125] },
    ifc: { name: "IFC Mall", zh: "上海国金中心商场", emoji: "💎", blurb: "Next to Shanghai Tower. 'The best mall in Shanghai', lots of designer brands.", maps: "上海国金中心商场", ll: [31.2382, 121.49795] },
    pearl: { name: "Oriental Pearl Tower", zh: "东方明珠", emoji: "🗼", blurb: "The pink ball TV tower. Photos from below, or go up for views.", maps: "东方明珠广播电视塔", ll: [31.24195, 121.49526] },
    hengshan: { name: "吉嘉 Luxury, Hengshan Rd", zh: "吉嘉Luxury 衡山路8号", emoji: "👛", blurb: "Second hand designer store for Cindy to sell. Room 105, Floor 1, Building 6, No. 8 Hengshan Rd.", maps: "衡山路8号", address: "上海市徐汇区衡山路8号6号楼一层105室", ll: [31.2084, 121.44267] },
    eight: { name: "8eight", zh: "永嘉路73号", emoji: "🍷", blurb: "Dinner spot from your list at 73 Yongjia Rd, Xuhui.", maps: "永嘉路73号", address: "上海市徐汇区永嘉路73号", ll: [31.2105, 121.459] },
    hongqiaotiandi: { name: "Hongqiao Tiandi + ZZER", zh: "虹桥天地 · ZZER", emoji: "🛍️", blurb: "Mall next to Hongqiao airport and station. ZZER designer store is in B1, HUBO underground passage.", maps: "虹桥天地", address: "上海市闵行区申长路 虹桥天地 B1 HUBO", ll: [31.19464, 121.31102] },
    dji: { name: "DJI flagship", zh: "大疆 新天地旗舰店", emoji: "🚁", blurb: "Two floor DJI concept store in an old shikumen house, with Hasselblad gear too. 119 Madang Rd, 10:00 to 22:00.", maps: "马当路119号 大疆", address: "上海市黄浦区马当路119号", ll: [31.2215, 121.4745] },
    hai550: { name: "HAI550 + Matcha Wang", zh: "HAI550 · 淮海中路550号", emoji: "🍵", blurb: "Michael Phan's pick for cool shops and boutiques. Matcha Wang (sheep and panda foam art) is on L1, 10:00 to 22:00. Queues can hit an hour on weekends.", maps: "淮海中路550号", address: "上海市黄浦区淮海中路550号", ll: [31.2240, 121.4730] },
    liyuan: { name: "Liyuan Road", zh: "丽园路", emoji: "🚶", blurb: "From your list. Right next to Tianzifang.", maps: "丽园路 上海", ll: [31.20823, 121.4695] },
    zhuanzhuan: { name: "Super Zhuanzhuan flagship", zh: "超级转转 上海旗舰店", emoji: "♻️", blurb: "Big second hand store. 2066 Nanjing West Rd, 10:00 to 22:00. A few minutes west of Jing'an Temple.", maps: "超级转转 上海旗舰店", address: "上海市静安区南京西路2066号", ll: [31.2238, 121.4365] },
    xinle: { name: "Xinle Road: Basement FG + W Management", zh: "新乐路", emoji: "👗", blurb: "Basement FG at No. 82 (in a restored 1932 mansion) and W Management at No. 19-1. Both Brandy Melville style.", maps: "新乐路82号", address: "上海市徐汇区新乐路82号", ll: [31.2190, 121.4515] },
    superbrand: { name: "Super Brand Mall", zh: "正大广场", emoji: "💄", blurb: "Next to the Oriental Pearl. WOW-Beauty is on 3F (3F02-04), and there's a W Management on 3F too.", maps: "正大广场", ll: [31.23865, 121.49474] },
    yuhealth: { name: "Yu Health spa, Huashan Rd", zh: "裕和堂 华山路店", emoji: "💆", blurb: "501, 5F, Building 6 podium, 800 Huashan Rd. Near Wukang Rd. 9:30 to 23:00. Book by email or phone: 021-62268933.", maps: "华山路800号 裕和堂", address: "上海市长宁区华山路800号6号楼裙楼5楼501", ll: [31.2120, 121.4330] },
    sha: { name: "Hongqiao Airport T2", zh: "虹桥国际机场 2号航站楼", emoji: "✈️", blurb: "Roger and Helen's flight to Guangzhou.", maps: "虹桥机场T2航站楼", ll: [31.1955, 121.329] },
  },

  days: [
    {
      n: 1, date: "2026-12-25", label: "Fri Dec 25", title: "Arrive → Bund → ferry across the river",
      vibe: "Christmas night. Land, drop bags, walk Nanjing Road and take the ferry across for the skyline.",
      highlights: ["nanjingroad", "huawei", "bund", "northbund"],
      tips: [
        "Fill in the China arrival card before landing.",
        "Book a Didi 6 seater (商务车) from the airport for 4 people with bags.",
      ],
      schedule: [
        { t: "18:35", title: "Land at Pudong T1", place: "pvg" },
        { t: "18:35", end: "20:00", title: "Immigration and bags", note: "First entry into China, so allow time. Set up the Alipay metro code while you wait." },
        { t: "20:00", title: "Didi to the hotel", go: [{ taxi: "6 seater Didi, about 60 min, roughly ¥200 to 250" }] },
        { t: "21:00", title: "Check in", place: "hotel" },
        { t: "21:15", end: "21:45", title: "Walk Nanjing Road to the river + Huawei", place: "nanjingroad", also: ["huawei"], note: "The Times Square of Shanghai, best with the neon on. Huawei and most shops close around 22:00, so pop in on the way.", go: [{ walk: "5 min from the hotel to Nanjing Road" }], foodLabel: "Also on Nanjing Road", foodIcon: "🛍️", food: [
          { name: "W Management flagship", zh: "w.management 第一百货 B1", what: "B1 of Shanghai No.1 Department Store. May close around 22:00. More branches on Days 3 and 4.", maps: "上海市第一百货商店" },
        ] },
        { t: "21:45", end: "22:00", title: "The Bund", place: "bund", note: "Riverside promenade facing the Pudong skyline. Quick look on the way to the ferry.", go: [{ walk: "End of Nanjing Road" }] },
        { t: "22:00", end: "23:00", title: "Ferry across the river for the skyline", place: "northbund", note: "From Jinling East Rd pier, ride across to the Pudong side and back to see the Bund and Pudong skylines from the water. Costs a couple of yuan. Check the last ferry time at the pier: the skyline lights also switch off late at night.", go: [{ walk: "About 10 min south along the Bund to Jinling East Rd pier" }] },
        { t: "23:00", meal: "Late dinner", area: "near the hotel", food: [
          { name: "Hen Jiu Yi Qian skewers", zh: "很久以前羊肉串", what: "From your list. Viral skewers and 1 litre beers. Open late.", maps: "很久以前羊肉串 人民广场" },
          { name: "Yang's Fried Dumplings", zh: "小杨生煎", what: "From your list. Pan fried soup buns.", maps: "小杨生煎 黄河路" },
          { name: "Lai Lai Xiao Long", zh: "莱莱小笼", what: "From your list. Crab soup dumplings. Check if still open.", maps: "莱莱小笼" },
        ] },
        { t: "23:30", title: "INS Land (Christmas night)", note: "The 7 floor club complex. Friday is one of its peak nights.", place: "insland", optional: true, go: [{ taxi: "Didi, about 15 min" }] },
      ],
    },
    {
      n: 2, date: "2026-12-26", label: "Sat Dec 26", title: "Yu Garden → Xintiandi → INS",
      vibe: "Old Shanghai in the morning, a long rest, dinner, then the big club night.",
      highlights: ["yugarden", "xintiandi", "hai550", "tianzifang", "insland"],
      tips: [
        "Yu Garden tickets: book ahead on Trip.com or WeChat with your passport.",
        "Matcha Wang queues can hit an hour on a Saturday. Skip it if the line is huge.",
      ],
      schedule: [
        { t: "07:30", title: "Go to Yu Garden", go: [{ line: "10", text: "East Nanjing Rd → Yuyuan Garden, 1 stop" }, { walk: "Or walk 20 min" }] },
        { t: "07:45", end: "08:30", meal: "Breakfast", area: "in the Yu Garden bazaar", food: [
          { name: "Nanxiang Steamed Bun", zh: "南翔馒头店", what: "From your list. Soup dumplings, before the queues build.", maps: "南翔馒头店 豫园" },
        ] },
        { t: "08:30", end: "10:30", title: "Yu Garden", place: "yugarden", note: "Classical garden plus a bazaar of shops and food. Garden first, then the bazaar." },
        { t: "10:30", title: "To Xintiandi", go: [{ line: "10", text: "Yuyuan Garden → Xintiandi, 2 stops" }] },
        { t: "10:45", end: "11:30", title: "Xintiandi + DJI flagship", note: "Upscale area of old stone houses, designer shops and restaurants, like Yorkville.", place: "xintiandi", also: ["dji"] },
        { t: "11:30", end: "12:30", title: "HAI550 + Matcha Wang", note: "Cool shops and boutiques, Michael Phan's pick. Matcha Wang on L1 does sheep and panda foam art.", place: "hai550", go: [{ walk: "About 10 min" }] },
        { t: "12:30", end: "13:30", meal: "Lunch", area: "near Xintiandi", food: [
          { name: "Wu You Xian", zh: "茂名南路7号", what: "From your list. Room 103, No. 7 Maoming South Rd. About 10 min by Didi.", maps: "茂名南路7号" },
          { name: "A Niang Mian Guan", zh: "阿娘面馆", what: "From your list. Michelin listed noodle shop on Sinan Rd.", maps: "阿娘面馆 思南路" },
        ] },
        { t: "13:45", end: "15:00", title: "Tianzifang + Liyuan Road", note: "Small local lanes of cafes and boutiques. Liyuan Road is right next door.", place: "tianzifang", also: ["liyuan"], go: [{ taxi: "Didi about 10 min" }] },
        { t: "15:15", end: "18:00", title: "Rest at the hotel", place: "hotel", note: "Recharge before INS.", go: [{ taxi: "Didi about 15 min" }] },
        { t: "18:30", end: "20:15", meal: "Dinner", area: "near the hotel / People's Square", food: [
          { name: "Jia Jia Tang Bao", zh: "佳家汤包", what: "From your list. Famous soup dumplings on Huanghe Rd.", maps: "佳家汤包 黄河路" },
          { name: "YuXingJi crab roe noodles", zh: "裕兴记 蟹黄面", what: "From your list.", maps: "裕兴记 蟹黄面" },
        ] },
        { t: "20:15", end: "22:00", title: "Back to the hotel, get ready for INS", place: "hotel" },
        { t: "22:30", title: "INS Land", place: "insland", note: "The 7 floor club complex. Saturday is peak night.", go: [{ line: "10", text: "East Nanjing Rd → Xintiandi, 3 stops" }, { walk: "10 min to Fuxing Park" }, { taxi: "Didi home after" }] },
      ],
    },
    {
      n: 3, date: "2026-12-27", label: "Sun Dec 27", title: "LV ship → Jing'an → Anfu + Wukang",
      vibe: "Slow start after INS, then the west side shopping day.",
      highlights: ["lvship", "roastery", "jingan", "zhuanzhuan", "anfu", "wukang"],
      tips: [
        "One direction all day: east to west along Nanjing West Rd (LV ship, Roastery, Wujiang Rd, Jing'an Temple, Zhuanzhuan), then south to Anfu and Wukang.",
        "Late start on purpose: it's the morning after INS.",
      ],
      schedule: [
        { t: "10:00", meal: "Breakfast", area: "near the hotel", food: [
          { name: "Ding Xing Lu dan bing", zh: "定兴路蛋饼摊 定兴路6号", what: "From your list. Famous egg pancake stall at 6 Dingxing Rd, 05:30 to 13:00. About 15 min walk.", maps: "定兴路6号" },
          { name: "Shu Cai Ji", zh: "云南中路142号", what: "From your list. Hole in the wall at 142 to 146 Yunnan Middle Rd, from 06:30. 10 min walk.", maps: "云南中路142号" },
        ] },
        { t: "11:00", title: "To the LV ship", go: [{ line: "2", text: "East Nanjing Rd → West Nanjing Rd, 2 stops" }, { walk: "A few minutes to Zhangyuan" }] },
        { t: "11:15", end: "12:00", title: "The Louis, LV ship", note: "Louis Vuitton's giant ship shaped store at Zhangyuan.", place: "lvship" },
        { t: "12:00", end: "12:30", title: "Starbucks Reserve Roastery", note: "The huge Starbucks flagship roastery, near the LV ship.", place: "roastery", go: [{ walk: "About 10 min" }] },
        { t: "12:30", end: "13:30", meal: "Lunch", area: "on Wujiang Road", food: [
          { name: "Yang's Fried Dumplings", zh: "小杨生煎 吴江路", what: "From your list. The Wujiang Rd shop.", maps: "小杨生煎 吴江路" },
        ], also: ["wujiang"] },
        { t: "13:30", end: "14:00", title: "Jing'an Temple", note: "Golden Buddhist temple among the skyscrapers. Throw a coin at the wishing urn.", place: "jingan", go: [{ walk: "About 15 min west along Nanjing West Rd" }, { line: "2", text: "Or West Nanjing Rd → Jing'an Temple, 1 stop" }] },
        { t: "14:00", end: "14:45", title: "Super Zhuanzhuan", place: "zhuanzhuan", note: "Big second hand flagship store on Nanjing West Rd.", go: [{ walk: "About 8 min further west" }] },
        { t: "14:45", title: "To Anfu Road", go: [{ taxi: "Didi about 10 min south" }, { line: "7", text: "Or Jing'an Temple → Changshu Rd, 1 stop" }] },
        { t: "15:00", end: "16:45", title: "Anfu Road shopping", note: "Trendy shopping street: Harmay, cafes, local designer shops.", place: "anfu", foodLabel: "Shops from your list", foodIcon: "🛍️", food: [
          { name: "Harmay", zh: "话梅 安福路", what: "Skincare and perfume, the Anfu Rd flagship.", maps: "话梅 安福路" },
          { name: "Haus Nowhere", zh: "HAUS NOWHERE", what: "Sunglasses (Gentle Monster's concept store).", maps: "HAUS NOWHERE 上海" },
          { name: "To Summer", zh: "观夏", what: "Chinese fragrance brand.", maps: "观夏 上海" },
          { name: "Urban Revivo", zh: "UR", what: "Clothing.", maps: "Urban Revivo 上海" },
        ] },
        { t: "16:45", end: "17:30", title: "Wukang Road", note: "Leafy old French Concession street that runs into Anfu Road.", place: "wukang", go: [{ walk: "Anfu Rd runs into it" }] },
        { t: "18:00", end: "19:30", meal: "Dinner", area: "on the way back", food: [
          { name: "Hen Jiu Yi Qian skewers", zh: "很久以前羊肉串", what: "From your list.", maps: "很久以前羊肉串" },
          { name: "Shu Cai Ji", zh: "云南中路142号", what: "From your list. Near the hotel, open until 20:00.", maps: "云南中路142号" },
        ] },
      ],
    },
    {
      n: 4, date: "2026-12-28", label: "Mon Dec 28", title: "Super Brand Mall → Xinle Rd → spa",
      vibe: "WOW-Beauty and the Pearl, Xinle Rd shops, Cindy's selling stop, then the spa and a nice dinner.",
      highlights: ["superbrand", "pearl", "xinle", "hengshan", "yuhealth", "eight"],
      tips: [
        "Book the Yu Health spa ahead: 021-62268933.",
        "Bring Cindy's items for 吉嘉 Luxury.",
      ],
      schedule: [
        { t: "09:00", meal: "Breakfast", area: "near the hotel", food: [
          { name: "Shu Cai Ji", zh: "云南中路142号", what: "From your list. 142 to 146 Yunnan Middle Rd, from 06:30. 10 min walk.", maps: "云南中路142号" },
          { name: "Jia Jia Tang Bao", zh: "佳家汤包", what: "From your list, if you missed it.", maps: "佳家汤包 黄河路" },
          { name: "Holiland", zh: "好利来", what: "From your list. Bakery.", maps: "好利来 南京东路" },
        ] },
        { t: "10:00", title: "To Lujiazui", go: [{ line: "2", text: "East Nanjing Rd → Lujiazui, 1 stop" }] },
        { t: "10:15", end: "12:00", title: "Super Brand Mall: WOW-Beauty", place: "superbrand", also: ["pearl"], note: "Big mall next to the Oriental Pearl. WOW-Beauty is on 3F, and the Pearl is right outside for photos." },
        { t: "12:00", end: "13:00", meal: "Lunch", area: "inside Super Brand Mall" },
        { t: "13:00", title: "To Xinle Road", go: [{ line: "2", text: "Lujiazui → People's Square" }, { line: "1", text: "People's Square → South Shaanxi Rd, 2 stops" }, { walk: "About 10 min" }] },
        { t: "13:45", end: "15:00", title: "Basement FG + W Management", note: "Two Brandy Melville style shops. Basement FG is in a restored 1932 mansion.", place: "xinle" },
        { t: "15:15", end: "16:15", title: "吉嘉 Luxury: sell Cindy's items", note: "Second hand designer store, where Cindy sells her items.", place: "hengshan", go: [{ taxi: "Didi about 10 min" }] },
        { t: "16:30", end: "18:30", title: "Yu Health spa", place: "yuhealth", note: "Spa, Huashan Rd branch, the closest to Hengshan Rd and dinner. Book ahead.", go: [{ taxi: "Didi about 10 min" }] },
        { t: "19:30", end: "21:30", title: "Dinner at 8eight", note: "Dinner spot from your list on Yongjia Rd, Xuhui.", place: "eight", go: [{ taxi: "Didi about 10 min" }] },
        { t: "21:30", title: "Home", place: "hotel", go: [{ taxi: "Didi about 15 min" }] },
      ],
    },
    {
      n: 5, date: "2026-12-29", label: "Tue Dec 29", title: "Hongqiao → fly to Guangzhou",
      vibe: "Pack up, ride Line 2 to Hongqiao, ZZER and lunch, then split up.",
      highlights: ["hongqiaotiandi", "sha"],
      tips: [
        "Line 2 runs straight from East Nanjing Rd to Hongqiao. Lots of room for bags.",
        "Roger + Helen: be at Hongqiao T2 by about 15:00 for the 16:35 flight.",
      ],
      schedule: [
        { t: "09:00", meal: "Breakfast", area: "near the hotel", food: [
          { name: "Yang's Fried Dumplings", zh: "小杨生煎", what: "From your list.", maps: "小杨生煎 黄河路" },
          { name: "Holiland", zh: "好利来", what: "From your list. Bakery.", maps: "好利来 南京东路" },
        ] },
        { t: "10:30", title: "Check out with bags", place: "hotel" },
        { t: "10:45", title: "To Hongqiao", go: [{ line: "2", text: "East Nanjing Rd → Hongqiao Railway Station, direct, ~50 min" }] },
        { t: "11:45", end: "13:30", title: "ZZER + lunch at Hongqiao Tiandi", place: "hongqiaotiandi", note: "Mall next to Hongqiao airport. ZZER designer store is in B1, HUBO passage. Eat in the mall." },
        { t: "14:30", title: "Roger + Helen: to Hongqiao T2", place: "sha", go: [{ line: "2", text: "Hongqiao Railway Station → Hongqiao Airport T2, 1 stop" }] },
        { t: "16:15", title: "Kody + Cindy: to the airport", note: "Flight to Fuzhou at 19:00. Which airport? If it's Hongqiao T2, it's 1 stop on Line 2 from Hongqiao Tiandi." },
        { t: "16:35", title: "Roger + Helen: HO 1867 to Guangzhou", note: "Lands 19:05 at Baiyun." },
        { t: "19:00", title: "Kody + Cindy: flight to Fuzhou" },
      ],
    },
  ],
};
