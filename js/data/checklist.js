// Packing + prep checklist, built from what's on the plan.
// Ticks are saved per phone (localStorage), so each person keeps their own.
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.checklist = [
  {
    icon: "🛂", title: "Documents",
    items: [
      { id: "passport", text: "Passport", note: "Valid well past Jan 2027. 6 months left is the safe rule." },
      { id: "china-entry", text: "China entry sorted for each person", note: "Canadian passports are visa free in China for up to 30 days. You're there Dec 25 to Jan 5. Any other passport: check." },
      { id: "twac", text: "Taiwan arrival card done online", note: "twac.immigration.gov.tw, a few days before Dec 22." },
      { id: "china-card", text: "China arrival card", note: "Fill it in before landing in Shanghai." },
      { id: "insurance", text: "Travel insurance" },
      { id: "offline", text: "Offline copies of flights and hotels", note: "Screenshot the hotel addresses in Chinese too. Data can be slow right after landing." },
    ],
  },
  {
    icon: "💳", title: "Money",
    items: [
      { id: "alipay", text: "Alipay set up with your card, passport verified", note: "Do it at home, not at the airport. Didi and the metro QR code live inside it." },
      { id: "wechat", text: "WeChat Pay set up too", note: "Backup for places that don't take Alipay." },
      { id: "card", text: "Credit card with no foreign exchange fee", note: "Tell the bank you're travelling. Alipay charges 3% on payments over ¥200." },
      { id: "ntd", text: "Plan for Taiwan cash", note: "Take NT$ from the 7-Eleven ATM at Taoyuan. Fuhang, night markets and Wufenpu are mostly cash only." },
      { id: "rmb", text: "Some RMB cash", note: "For haggling at the Guangzhou wholesale malls." },
    ],
  },
  {
    icon: "📱", title: "Phone and apps",
    items: [
      { id: "esim", text: "eSIMs for Taiwan and China", note: "A Trip.com China eSIM routes abroad, so Google and Instagram work without a VPN." },
      { id: "apps-china", text: "China apps: Alipay, WeChat, Amap, Dianping, Rednote", note: "Log in to each one before you go." },
      { id: "apps-tw", text: "Taiwan apps: Uber, Google Maps, Klook", note: "The Dec 24 driver voucher is in Klook." },
      { id: "translate", text: "Offline Chinese in a translate app", note: "Download it in Apple or Google Translate." },
      { id: "powerbank", text: "Power bank in carry on, never checked", note: "Chinese domestic flights (Dec 29, Jan 1) only allow ones with the 3C (CCC) mark. A Canadian one may be taken, so consider buying one in Shanghai." },
      { id: "adapter", text: "Plug adapter", note: "Taiwan uses Canadian plugs. China is 220V with mixed sockets: Canadian two pin plugs fit most, but bring a universal adapter." },
      { id: "voltage", text: "Hair tools that work on 220V", note: "Check dryers and straighteners for 110 to 240V. If they only say 110V they'll burn out in China." },
      { id: "cables", text: "Charging cables" },
    ],
  },
  {
    icon: "🧥", title: "Clothes",
    items: [
      { id: "coat", text: "A warm coat for Shanghai", note: "The coldest stop. Late December is often single digits, colder at night." },
      { id: "layers", text: "Layers and a light jacket", note: "Taiwan around 15 to 20°C, Guangzhou around 10 to 19°C." },
      { id: "rain", text: "Umbrella or rain jacket", note: "Jiufen is often rainy, and Guangdong is forecast to have a wetter than normal winter." },
      { id: "shoes", text: "Comfortable walking shoes", note: "Lots of walking every day, and Elephant Mountain is steep stairs." },
      { id: "club", text: "Going out outfit", note: "INS Land on Sat Dec 26, maybe Christmas night too. Ai Nightclub in Taipei if you go." },
      { id: "scooter", text: "Closed shoes, sunglasses, sunscreen for the scooter day", note: "Yingxi Fenglin, Mon Jan 4." },
    ],
  },
  {
    icon: "🛍️", title: "Shopping",
    items: [
      { id: "space", text: "Empty space in your suitcase", note: "Guangzhou wholesale malls come last. Check the CI 522 home baggage allowance." },
      { id: "duffel", text: "A foldable duffel bag", note: "For the overflow on the way home." },
      { id: "bags", text: "Reusable shopping bags", note: "For the mall days." },
      { id: "cindy", text: "Cindy: items to sell at 吉嘉 Luxury", note: "Shanghai, Mon Dec 28." },
    ],
  },
  {
    icon: "🩹", title: "Health and small stuff",
    items: [
      { id: "meds", text: "Meds, plus cold and stomach basics" },
      { id: "motion", text: "Motion sickness tablets", note: "The road up to Jiufen winds a lot." },
      { id: "tissues", text: "Tissues, wet wipes, hand sanitizer", note: "Many public toilets in China have no paper." },
      { id: "sleep", text: "Eye mask and earplugs", note: "For the overnight CI 31 to Taipei." },
    ],
  },
  {
    icon: "📅", title: "Book before you go",
    items: [
      { id: "driver", text: "Taiwan private driver for Dec 24", note: "Booked on Klook ✓ Bring about NT$1,500 cash for overtime." },
      { id: "amei", text: "A-Mei Teahouse table, Dec 24" },
      { id: "yugarden", text: "Yu Garden night tour, Sat Dec 26, 18:00", note: "豫享山林 on the 上海豫园 WeChat mini program, with your passports." },
      { id: "yuhealth", text: "Yu Health spa, Dec 28", note: "021 6226 8933." },
      { id: "fuzhou", text: "Kody + Cindy: Shanghai to Fuzhou, Dec 29" },
      { id: "cruise", text: "Pearl River night cruise, Jan 1", note: "It's a public holiday, so it'll be busy." },
      { id: "trains", text: "Yingde trains for Mon Jan 4", note: "Guangzhou South ↔ Yingde West. Get changeable tickets in case of rain." },
      { id: "sis", text: "SiS couple shoot, Jan 1 morning", note: "Confirmed. Send them the style and time, and get the address." },
      { id: "spa24", text: "24 hour spa for Jan 4 night", note: "Pick from the Guangzhou Jan 4 dropdown, then call about sleeping over and big suitcases." },
    ],
  },
];
