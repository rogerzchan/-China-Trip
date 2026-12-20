// Taiwan: Tue Dec 22 to Fri Dec 25, 2026
// Places are referenced by id from the schedule. Photos: drop files into
// photos/taiwan/<place-id>-1.jpg, -2.jpg, -3.jpg, -4.jpg (see photos/README.md).

window.TRIP = window.TRIP || { cities: {} };

window.TRIP.cities.taiwan = {
  id: "taiwan",
  name: "Taiwan",
  zh: "台灣",
  dates: "Dec 22 to 25",
  tz: "Asia/Taipei",
  emoji: "🏮",
  accent: "#d9483b",

  hotel: {
    name: "MAYERINN",
    zh: "美亞商旅",
    address: "台北市中正區忠孝西路一段50號5樓",
    addressEn: "5F, 50 Zhongxiao W Rd Sec 1, Zhongzheng District, Taipei",
    nearest: "Taipei Main Station 台北車站 (Red R10, Blue BL12, Airport MRT A1), right across the street",
    notes: "2 rooms, 2 people each. Inside Asia Plaza Tower 亞洲廣場大樓: go in the main entrance and up to the 5th floor lobby. Check in from 17:00, check out by 12:00. Early arrival requested: the hotel will try, depending on availability on the day.",
  },

  flights: [
    { label: "Arrive", code: "CI 31", when: "Tue Dec 22, 05:40", route: "Vancouver → Taoyuan T2" },
    { label: "Leave", code: "CI 503", when: "Fri Dec 25, 16:35", route: "Taoyuan T2 → Shanghai Pudong T1 (lands 18:35)" },
  ],

  essentials: [
    { icon: "💳", title: "EasyCard 悠遊卡", text: "Buy one each at the airport 7-Eleven, load NT$500. Works on MRT, buses, 7-Eleven and some taxis." },
    { icon: "🚇", title: "Your station: Taipei Main 台北車站", text: "Red line R10, Blue line BL12, and the Airport MRT A1. The hotel is across Zhongxiao W Rd from the station. Lobby on 5F." },
    { icon: "💵", title: "Bring cash", text: "Night markets, Fuhang Soy Milk and Wufenpu are mostly cash only. ATMs in any 7-Eleven." },
    { icon: "🚕", title: "Taxi or Uber", text: "Cheap split 4 ways. A normal taxi fits 4 people, not 4 big suitcases." },
    { icon: "🗺️", title: "Apps", text: "Directions here open Apple Maps with transit. Each place also has a Google Maps button. Uber works too." },
    { icon: "☔", title: "December weather", text: "Around 15 to 20°C, often drizzly in the north (Jiufen especially). Pack a light jacket and umbrella." },
  ],

  cut: [
    { name: "Shilin Night Market", why: "Too similar to Raohe and Ningxia, and further away" },
    { name: "Nanjichang Night Market", why: "Same reason" },
    { name: "Tamsui and Beitou", why: "Each needs half a day. Beitou hot springs is first to add back if time frees up" },
    { name: "Taipei 101 observatory", why: "Elephant Mountain gives the better view of 101, for free" },
    { name: "Extra hike on Day 3", why: "Elephant Mountain covers the hike" },
  ],

  decide: [
    "Master Kim Beef Noodle: what's the Chinese name or area? It slots in as a lunch",
    "Ai Nightclub on Wednesday night: yes or no",
    "Christmas Eve: Christmasland in Banqiao, or a sit down dinner back in Taipei",
    "MAYERINN: is breakfast included? Did the early arrival on Dec 22 work out?",
  ],

  places: {
    airport: { name: "Taoyuan Airport T2", zh: "桃園國際機場 第二航廈", emoji: "✈️", blurb: "Where you land and leave from." , maps: "桃園國際機場第二航廈", ll: [25.0768, 121.233] },
    hotel: { name: "MAYERINN", zh: "美亞商旅", emoji: "🏨", blurb: "Home base for 3 nights, right across from Taipei Main Station. Look for the Asia Plaza Tower 亞洲廣場大樓 sign, then go up to the 5th floor lobby.", maps: "美亞商旅 台北市中正區忠孝西路一段50號", address: "台北市中正區忠孝西路一段50號5樓", ll: [25.0461, 121.5156] },
    fuhang: { name: "Fuhang Soy Milk", zh: "阜杭豆漿", emoji: "🥛", blurb: "Taipei's most famous breakfast, Michelin listed. Salty soy milk, thick egg flatbread, youtiao. Cash only, closed Mondays, open until 12:30.", maps: "阜杭豆漿", address: "台北市中正區忠孝東路一段108號2樓 (華山市場)", ll: [25.04425, 121.52492] },
    dihua: { name: "Dihua Street", zh: "迪化街", emoji: "🏮", blurb: "Taipei's oldest street. A kilometre of old shophouses selling tea, dried goods and herbs, with cafes tucked inside.", maps: "迪化街一段 台北", ll: [25.05617, 121.51022] },
    chifeng: { name: "Zhongshan + Chifeng Street", zh: "中山 · 赤峰街", emoji: "☕", blurb: "Trendy lanes one MRT stop north of the hotel: cafes, small boutiques, vintage shops.", maps: "赤峰街 台北", ll: [25.05522, 121.51963] },
    ningxia: { name: "Ningxia Night Market", zh: "寧夏夜市", emoji: "🍢", blurb: "Compact and local, about 15 min walk north of the hotel. Oyster omelette, taro balls, grilled mochi.", maps: "寧夏夜市", ll: [25.05619, 121.51522] },

    ximending: { name: "Ximending", zh: "西門町", emoji: "🛍️", blurb: "Taipei's busiest youth neighbourhood. Shopping, anime and pop culture, street food. Most shops open around 11.", maps: "西門町 台北", ll: [25.04297, 121.50638] },
    donki: { name: "Don Don Donki Ximen", zh: "唐吉訶德 西門店", emoji: "🐧", blurb: "Japan's famous discount store, open 24 hours. Snacks, skincare, souvenirs.", maps: "DON DON DONKI 西門店", ll: [25.0445, 121.50682] },
    songshan: { name: "Songshan Cultural & Creative Park", zh: "松山文創園區", emoji: "🎨", blurb: "Old tobacco factory turned design park. Taiwanese designer brands, plus Eslite next door.", maps: "松山文創園區", ll: [25.04503, 121.55951] },
    taipei101: { name: "Taipei 101 + Xinyi", zh: "台北101 · 信義區", emoji: "🏙️", blurb: "The landmark tower and the luxury malls around it. Quick walk through and photos.", maps: "台北101", ll: [25.03384, 121.5645] },
    elephant: { name: "Elephant Mountain", zh: "象山步道", emoji: "🌇", blurb: "20 to 25 min of steep stairs to the Six Giant Rocks, the classic sunset view of Taipei 101. Sunset is about 17:10.", maps: "象山步道 登山口", ll: [25.02654, 121.57554] },
    wufenpu: { name: "Wufenpu", zh: "五分埔商圈", emoji: "👕", blurb: "Wholesale clothing alleys, the cheapest shopping in Taipei. Bring cash.", maps: "五分埔商圈", ll: [25.04387, 121.57514] },
    raohe: { name: "Raohe Night Market", zh: "饒河街觀光夜市", emoji: "🌶️", blurb: "The best night market. Start with the pepper bun 福州世祖胡椒餅 at the entrance by Ciyou Temple.", maps: "饒河街觀光夜市", ll: [25.0509, 121.5774] },
    ai: { name: "Ai Nightclub", zh: "Ai 夜店", emoji: "🪩", blurb: "Big Xinyi club. Its site lists Wednesday as an all you can drink night. Check before going.", maps: "台北市信義區松壽路12號", address: "台北市信義區松壽路12號7樓", ll: [25.03532, 121.56604] },

    shifenfalls: { name: "Shifen Waterfall", zh: "十分瀑布", emoji: "💧", blurb: "Wide curtain waterfall, short walk from the car park.", maps: "十分瀑布", ll: [25.04895, 121.78731] },
    shifen: { name: "Shifen Old Street lanterns", zh: "十分老街 · 天燈", emoji: "🏮", blurb: "Write your wishes on a sky lantern and release it right on the train tracks. About NT$250 to 300 for a 4 colour lantern.", maps: "十分老街", ll: [25.04261, 121.77662] },
    jiufen: { name: "Jiufen Old Street", zh: "九份老街", emoji: "⛰️", blurb: "Gold rush mountain town of narrow lanes. Snack on taro balls 芋圓 and peanut ice cream rolls.", maps: "九份老街", ll: [25.10862, 121.84443] },
    amei: { name: "A-Mei Teahouse", zh: "阿妹茶樓", emoji: "🍵", blurb: "The red lantern teahouse people call the Spirited Away building. Tea with a view as the lanterns come on.", maps: "阿妹茶樓", ll: [25.10853, 121.84366] },
    christmasland: { name: "Christmasland, Banqiao", zh: "新北歡樂耶誕城", emoji: "🎄", blurb: "Huge free Christmas lights at New Taipei City Hall. 17:30 to 23:00, light show every half hour, runs until Dec 27.", maps: "新北市政府 歡樂耶誕城", ll: [25.0125, 121.46545] },

    dingyuan: { name: "Ding Yuan Soy Milk", zh: "鼎元豆漿", emoji: "🥟", blurb: "Classic Taiwanese breakfast near CKS Memorial Hall. Compare it with Fuhang.", maps: "鼎元豆漿 金華街", ll: [25.03135, 121.5222] },
    cks: { name: "CKS Memorial Hall", zh: "中正紀念堂", emoji: "🏛️", blurb: "The big white hall and plaza. Guard changing every hour on the hour.", maps: "中正紀念堂", ll: [25.03458, 121.52178] },
    chunshui: { name: "Chun Shui Tang", zh: "春水堂", emoji: "🧋", blurb: "The teahouse that claims to have invented bubble tea.", maps: "春水堂 中正紀念堂", ll: [25.0365, 121.5192] },
    dtf: { name: "Original Din Tai Fung", zh: "鼎泰豐 信義店", emoji: "🥢", blurb: "The original location. Get there before it opens for an early queue number.", maps: "鼎泰豐 信義店", address: "台北市大安區信義路二段194號", ll: [25.03358, 121.53] },
    yongkang: { name: "Yongkang Street", zh: "永康街", emoji: "🍧", blurb: "Food street right by Din Tai Fung. Wander while you wait for your number.", maps: "永康街 台北", ll: [25.03246, 121.52973] },
  },

  days: [
    {
      n: 1, date: "2026-12-22", label: "Tue Dec 22", title: "Old Taipei + Zhongshan",
      vibe: "Jet lag day. Stay close to the hotel, eat well, rest, early night.",
      highlights: ["fuhang", "dihua", "chifeng", "ningxia"],
      tips: [
        "Fill in the Taiwan arrival card online a few days before you fly.",
        "Set an alarm for the nap. Sleeping past 18:00 wrecks your jet lag.",
      ],
      schedule: [
        { t: "05:40", title: "Land at Taoyuan T2", place: "airport" },
        { t: "05:40", end: "07:00", title: "Immigration, bags, 7-Eleven", note: "Buy 4 EasyCards, grab an eSIM or SIM, take cash from the ATM." },
        { t: "07:10", title: "Airport MRT to the city", note: "Express train, about 40 min, NT$150. Plenty of room for bags.",
          go: [{ line: "A", text: "A13 Airport T2 → A1 Taipei Main" }] },
        { t: "07:55", title: "Walk to the hotel", note: "About 10 min from the Airport MRT, across Zhongxiao W Rd from the station.",
          go: [{ walk: "A1 Taipei Main → MAYERINN, about 10 min" }] },
        { t: "08:10", title: "Drop bags at MAYERINN", place: "hotel", note: "Lobby on 5F. Freshen up. Official check in is 17:00; they'll try to get you in earlier." },
        { t: "08:40", title: "Head to breakfast", go: [{ line: "BL", text: "BL12 Taipei Main → BL13 Shandao Temple, 1 stop, exit 5" }, { walk: "Or walk about 15 min" }] },
        { t: "09:00", end: "10:15", title: "Fuhang Soy Milk", place: "fuhang", note: "Taipei's most famous breakfast: salty soy milk, thick egg flatbread, youtiao. Queue, then eat. Cash only." },
        { t: "10:15", title: "Taxi to Dihua Street", go: [{ taxi: "About 10 min, ~NT$150" }] },
        { t: "10:30", end: "12:30", title: "Dihua Street", note: "Taipei's oldest street: old shophouses selling tea, dried goods and herbs, with cafes tucked inside.", place: "dihua" },
        { t: "12:30", end: "13:30", meal: "Lunch", area: "around Dihua Street / Dadaocheng", food: [
          { name: "Mai Mian Yan Zai", zh: "賣麵炎仔", what: "Michelin Bib Gourmand. Simple noodles and braised pork, a local institution.", maps: "賣麵炎仔 大稻埕" },
          { name: "Ci Sheng Temple stalls", zh: "慈聖宮 廟口小吃", what: "Outdoor stalls under the trees in front of the temple. Lu rou fan, pork rib soup.", maps: "大稻埕慈聖宮", photo: "cisheng-1" },
          { name: "Minle Swordfish Rice Noodles", zh: "民樂旗魚米粉", what: "Famous fish soup with rice noodles. Mornings to early afternoon, sells out.", maps: "民樂旗魚米粉" },
          { name: "Yongle Chicken Rolls", zh: "永樂雞捲", what: "Fried rolls and soups by Yongle Market. Quick and cheap.", maps: "永樂雞捲大王" },
        ] },
        { t: "13:30", title: "To Zhongshan", go: [{ taxi: "About 10 min" }, { walk: "Or walk about 15 min" }] },
        { t: "14:00", end: "15:00", title: "Zhongshan + Chifeng Street", place: "chifeng", note: "Trendy lanes of cafes, small boutiques and vintage shops, all walkable." },
        { t: "15:00", end: "17:30", title: "Check in and nap", place: "hotel", note: "Official check in is 17:00. If the rooms aren't ready, stay out longer in Zhongshan and nap after 17:00.", go: [{ line: "R", text: "R11 Zhongshan → R10 Taipei Main, 1 stop" }] },
        { t: "18:30", end: "20:30", title: "Ningxia Night Market", note: "Compact, local night market. Oyster omelette, taro balls, grilled mochi.", place: "ningxia", go: [{ walk: "About 15 min walk north" }] },
        { t: "21:00", title: "Back to the hotel, early night", place: "hotel" },
      ],
    },
    {
      n: 2, date: "2026-12-23", label: "Wed Dec 23", title: "Ximending → Taipei 101 → Raohe",
      vibe: "Big day across the city: shopping, the sunset hike, and the best night market.",
      highlights: ["ximending", "songshan", "taipei101", "elephant", "wufenpu", "raohe"],
      tips: [
        "Be at the bottom of Elephant Mountain by 16:20 for the 17:10 sunset.",
        "Wufenpu and Raohe are next to each other. From Songshan station, the Green line plus one Red line stop gets you home.",
      ],
      schedule: [
        { t: "08:30", title: "Breakfast", place: "hotel", note: "Check if breakfast comes with the room. If not, there's plenty around Taipei Main." },
        { t: "10:00", title: "Go to Ximending", go: [{ line: "BL", text: "BL12 Taipei Main → BL11 Ximen, 1 stop" }, { walk: "Or walk about 15 min" }] },
        { t: "10:15", end: "12:30", title: "Ximending + Don Don Donki", note: "Taipei's busiest youth area: shopping, anime, street food. Donki is the 24 hour Japanese discount store. Most shops open around 11.", place: "ximending", also: ["donki"] },
        { t: "12:30", end: "13:15", meal: "Lunch", area: "in Ximending", food: [
          { name: "Ay Chung Flour Rice Noodle", zh: "阿宗麵線", what: "Ximending's famous bowl. Standing only, very fast.", maps: "阿宗麵線 西門町", photo: "aychung-1" },
          { name: "Ya Rou Bian", zh: "鴨肉扁", what: "Despite the name, it's goose. Sliced goose and noodles, sit down.", maps: "鴨肉扁 西門町" },
          { name: "Tian Tian Li", zh: "天天利美食坊", what: "Cheap lu rou fan with a fried egg on top, plus oyster omelette.", maps: "天天利美食坊" },
          { name: "Lao Shandong Beef Noodles", zh: "老山東牛肉家常麵店", what: "Old school beef noodle soup in the Wannian building basement. Sit down.", maps: "老山東牛肉家常麵店" },
          { name: "Chengdu Starfruit Ice", zh: "成都楊桃冰", what: "Classic shaved ice dessert stop since 1966.", maps: "成都楊桃冰 西門町" },
        ] },
        { t: "13:15", title: "Head east", go: [{ line: "BL", text: "BL11 Ximen → BL16 Sun Yat-sen Memorial Hall, ~12 min" }, { walk: "Exit 5, 10 min walk" }] },
        { t: "13:30", end: "14:45", title: "Songshan Cultural & Creative Park", note: "Old tobacco factory turned design park, with Taiwanese designer brands and Eslite next door.", place: "songshan" },
        { t: "14:45", end: "16:00", title: "Taipei 101 + Xinyi malls", note: "The landmark tower and the luxury malls around it. Quick walk through and photos.", place: "taipei101", go: [{ taxi: "Taxi ~10 min, or walk 20 min" }] },
        { t: "16:00", title: "To the Elephant Mountain trailhead", go: [{ line: "R", text: "R03 Taipei 101 → R02 Xiangshan, exit 2" }, { walk: "Or walk 15 min from 101" }] },
        { t: "16:20", end: "17:40", title: "Elephant Mountain sunset", place: "elephant", note: "20 to 25 min of steep stairs to the classic view of 101. Sunset about 17:10, then 101 lights up. Bring water." },
        { t: "17:40", title: "Down, then taxi to Wufenpu", go: [{ taxi: "About 15 min" }] },
        { t: "18:00", end: "19:15", title: "Wufenpu clothing alleys", place: "wufenpu", note: "Wholesale clothing alleys, the cheapest shopping in Taipei. Bring cash." },
        { t: "19:15", end: "21:00", title: "Raohe Night Market", place: "raohe", note: "The best night market. Queue for the pepper bun at the Ciyou Temple entrance first.", go: [{ walk: "5 min walk from Wufenpu" }] },
        { t: "21:00", title: "Home", place: "hotel", go: [{ line: "G", text: "G19 Songshan → G14 Zhongshan, ~20 min" }, { line: "R", text: "R11 Zhongshan → R10 Taipei Main, 1 stop" }, { taxi: "Or taxi about 20 min" }] },
        { t: "23:00", title: "Ai Nightclub", note: "Big Xinyi club. Its site lists Wednesday as all you can drink. Check before going.", place: "ai", optional: true, go: [{ taxi: "About 20 min" }] },
      ],
    },
    {
      n: 3, date: "2026-12-24", label: "Thu Dec 24", title: "Shifen + Jiufen",
      vibe: "Christmas Eve. Private driver to the waterfall, sky lanterns and the lantern town, then Christmas lights.",
      highlights: ["shifenfalls", "shifen", "jiufen", "amei", "christmasland"],
      tips: [
        "Driver booked on Klook (voucher in Roger's email). 8 hours are included, from 09:00 to 17:00. After that it's NT$600 per hour, paid to the driver in cash, so bring about NT$1,500.",
        "The driver messages the day before. Reply, and confirm: skip Yehliu, drop off back at MAYERINN.",
        "Jiufen is often rainy in December. Bring umbrellas.",
      ],
      schedule: [
        { t: "07:45", title: "Breakfast", place: "hotel", note: "At the hotel if included, otherwise around Taipei Main." },
        { t: "09:00", title: "Driver pickup at the hotel", place: "hotel", note: "Meet at the ground floor entrance of Asia Plaza Tower 亞洲廣場大樓, not the 5F lobby. Booked on Klook: Shifen, Jiufen, skip Yehliu." },
        { t: "10:00", end: "10:45", title: "Shifen Waterfall", note: "Wide curtain waterfall, a short walk from the car park.", place: "shifenfalls" },
        { t: "11:00", end: "12:00", title: "Release sky lanterns", note: "Write your wishes on a sky lantern and let it go from the train tracks. About NT$250 to 300.", place: "shifen" },
        { t: "12:00", end: "13:00", meal: "Lunch", area: "on Shifen Old Street", food: [
          { name: "Stuffed chicken wings", zh: "雞翅包飯", what: "Chicken wing stuffed with fried rice. The Shifen classic, several stalls along the tracks.", maps: "十分老街 雞翅包飯" },
          { name: "Peanut ice cream roll", zh: "花生捲冰淇淋", what: "Shaved peanut brittle and ice cream in a crepe with coriander.", maps: "十分老街 花生捲冰淇淋" },
          { name: "Taiwanese sausage", zh: "香腸", what: "Grilled sausage stalls all along the old street.", maps: "十分老街" },
        ] },
        { t: "13:00", title: "Drive to Jiufen", go: [{ taxi: "Driver, about 40 min" }] },
        { t: "13:45", end: "16:00", title: "Jiufen Old Street", place: "jiufen", note: "Gold rush mountain town of narrow lanes. Wander the old street and the lanes off it.", foodLabel: "Snacks to try here", food: [
          { name: "Ah Gan Yi Taro Balls", zh: "阿柑姨芋圓", what: "The famous taro ball dessert, with a view from the seating area.", maps: "阿柑姨芋圓" },
          { name: "Lai Ah Po Taro Balls", zh: "賴阿婆芋圓", what: "The other famous taro ball shop, right on the old street.", maps: "賴阿婆芋圓" },
          { name: "A-Lan Grass Cakes", zh: "阿蘭草仔粿", what: "Chewy rice cakes with sweet or savoury fillings.", maps: "阿蘭草仔粿" },
          { name: "Peanut ice cream roll", zh: "花生捲冰淇淋", what: "Same idea as Shifen, if you didn't get one there.", maps: "九份老街 花生捲冰淇淋" },
        ] },
        { t: "16:00", end: "17:00", title: "Tea at A-Mei Teahouse", note: "The red lantern teahouse people call the Spirited Away building. Tea with a view.", place: "amei" },
        { t: "17:00", end: "17:45", title: "Lanterns light up", place: "jiufen", note: "The red lanterns come on at dusk. Photos on the Shuqi Road steps 豎崎路." },
        { t: "17:45", title: "Drive back to MAYERINN", note: "About 1 hour, more with Christmas Eve traffic. Pay the driver the overtime in cash (about 2 hours, NT$1,200).", go: [{ taxi: "Driver" }] },
        { t: "18:45", title: "Drop off at the hotel", place: "hotel", note: "Drop your stuff, then straight out to Banqiao." },
        { t: "19:00", title: "To Christmasland", go: [{ line: "BL", text: "BL12 Taipei Main → BL07 Banqiao, direct, ~10 min" }] },
        { t: "19:15", end: "21:30", title: "Christmasland + Christmas Eve dinner", place: "christmasland", note: "Huge free Christmas lights at New Taipei City Hall, light show every half hour. Short walk from Banqiao Station.", foodLabel: "Dinner time around Banqiao Station", food: [
          { name: "Mega City Banqiao", zh: "板橋大遠百", what: "Big mall next to City Hall with floors of sit down restaurants. Easiest for 4 on Christmas Eve.", maps: "板橋大遠百" },
          { name: "Global Mall Banqiao Station", zh: "環球購物中心 板橋車站", what: "Restaurants and a food court inside Banqiao Station, right on your MRT home.", maps: "環球購物中心 板橋車站" },
        ] },
        { t: "21:30", title: "Home", place: "hotel", go: [{ line: "BL", text: "BL07 Banqiao → BL12 Taipei Main, direct, ~10 min" }] },
      ],
    },
    {
      n: 4, date: "2026-12-25", label: "Fri Dec 25", title: "Last morning → Shanghai",
      vibe: "Check out and leave the bags at the hotel, classic breakfast and Din Tai Fung, then fly at 16:35.",
      highlights: ["dingyuan", "cks", "chunshui", "dtf", "yongkang"],
      tips: [
        "Ask the front desk to hold your bags after checkout. Be back for them by 12:15.",
        "Fill in the China arrival card before landing in Shanghai.",
      ],
      schedule: [
        { t: "07:45", title: "Check out, leave bags at the front desk", place: "hotel" },
        { t: "08:00", title: "To breakfast", go: [{ line: "R", text: "R10 Taipei Main → R07 Dongmen, direct, ~6 min" }] },
        { t: "08:15", end: "09:00", title: "Ding Yuan Soy Milk", note: "Classic Taiwanese breakfast near CKS. Compare it with Fuhang.", place: "dingyuan" },
        { t: "09:00", end: "10:00", title: "CKS Memorial Hall", place: "cks", note: "The big white memorial hall and plaza. Guard changing on the hour." },
        { t: "10:00", end: "10:30", title: "Bubble tea at Chun Shui Tang", note: "The teahouse that claims to have invented bubble tea.", place: "chunshui" },
        { t: "10:45", end: "12:00", title: "Original Din Tai Fung", place: "dtf", also: ["yongkang"], note: "The original Din Tai Fung, famous for soup dumplings. Get a queue number and wander Yongkang Street while you wait.", go: [{ walk: "Dongmen exit 5" }] },
        { t: "12:00", title: "Back to the hotel", go: [{ line: "R", text: "R07 Dongmen → R10 Taipei Main, direct" }] },
        { t: "12:15", title: "Pick up the bags", place: "hotel" },
        { t: "12:30", title: "To the airport", go: [{ walk: "About 10 min to the Airport MRT" }, { line: "A", text: "A1 Taipei Main → A13 Airport T2, ~40 min" }] },
        { t: "13:30", title: "Check in, security, immigration at T2", place: "airport" },
        { t: "16:35", title: "CI 503 to Shanghai Pudong", note: "Lands 18:35 at Pudong T1." },
      ],
    },
  ],
};
