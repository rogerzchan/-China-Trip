// Kodak PixPro FZ55 cheat sheet: 3 presets by lighting, plus shooting tips.
// Menu names can differ slightly by firmware: if one isn't there, use the closest match.
window.TRIP = window.TRIP || { cities: {} };

window.TRIP.camera = {
  model: "Kodak PixPro FZ55",
  intro: "Pick the card that matches the light. Program AE remembers what you set last, so switching between cards 1 and 2 is only a couple of changes.",
  presets: [
    {
      icon: "☀️", title: "1. Bright and sunny", when: "Outdoors in good light: Taipei streets, Jiufen in the afternoon, Yingxi Fenglin.",
      options: [
        {
          name: "Easiest: Sunset scene", why: "Warm but natural. Less orange than Cloudy.",
          steps: ["MODE → Scene (SCN) → Sunset", "Flash: Force Off"],
        },
        {
          name: "Or: the warm Program AE look", why: "The TikTok setup. Change Cloudy to Daylight if it's too orange.",
          steps: [
            "MODE → Program AE",
            "Menu: Expo AiAE · 16M · Cont. AF Off · Single · Single AF · HDR Off",
            "White balance: Cloudy (warm) or Daylight (more natural)",
            "Colour: Normal",
            "SET: ISO Auto · Exposure −0.3",
            "Flash: Force Off",
          ],
        },
      ],
      tip: "−0.3 keeps skies and white clothes from blowing out.",
    },
    {
      icon: "⛅", title: "2. Grey day or indoors", when: "Overcast Shanghai, shade, malls, cafes, restaurants, Taotaoju.",
      options: [
        {
          name: "Program AE, tweaked", why: "Same mode as card 1, three changes.",
          steps: [
            "MODE → Program AE",
            "White balance: Cloudy outside on grey days (warms them up). Auto indoors: indoor lights are already warm, so Cloudy goes too orange",
            "SET: ISO 400 · Exposure 0",
            "Flash: Force Flash for people within about 2 m. Force Off for food, shop interiors and anything far away",
          ],
        },
      ],
      tip: "Indoor flash on people gives the classic digicam look. Stand close: the flash only reaches a few metres.",
    },
    {
      icon: "🌙", title: "3. Night", when: "Night markets, the Bund, Canton Tower, Jiufen lanterns, clubs.",
      options: [
        {
          name: "People at night", why: "Flash freezes them and gives the flash photo look.",
          steps: [
            "MODE → Program AE",
            "White balance: Auto",
            "SET: ISO 400 to 800 · Exposure 0",
            "Flash: Force Flash, from 1 to 3 m away",
            "With bright lights behind them (Bund, Canton Tower): try Slow Sync so the background shows. Hold very still",
          ],
        },
        {
          name: "Skylines and lights, no people", why: "Flash can't light a skyline, so turn it off and keep the camera still.",
          steps: [
            "MODE → Scene (SCN) → Night Landscape",
            "Flash: Off",
            "Rest the camera on a railing or wall. Use the 2 second self timer so pressing the button doesn't shake it",
          ],
        },
      ],
      tip: "Don't zoom in at night: zooming lets in less light, so photos come out blurrier. Stay fully zoomed out and walk closer.",
    },
  ],
  tips: [
    "Half press the shutter, wait for the green box and the beep, then press all the way.",
    "Hold it with both hands and elbows in. It's tiny and light, so it shakes easily.",
    "Keep ISO at 800 or below. Above that, night photos get very grainy.",
    "Wipe the lens before shooting. Fingerprints make everything hazy.",
    "Bring a spare SD card and the SD card reader to move photos to your phone.",
    "It charges by USB, so the same power bank and cable as your phone work.",
  ],
};
