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
  look: "The digicam look is flash, a little warmth, rich colours and a bit of grain. It comes from light (sun or flash), not from cranking brightness up. Small changes, one at a time.",
  howto: [
    { q: "📉 Photo is too dark", a: "Outside or in daylight: Exposure +0.3. Indoors or at night: turn on Force Flash first, then ISO up to 800. Only then try +0.3 to +0.7.", why: "Don't go past +0.7. More brightness on this small sensor means grain, blur and a washed out picture, which kills the digicam look." },
    { q: "🌫️ Too bright or washed out", a: "Exposure −0.3, or −0.7 in strong sun or on snow and white walls.", why: "A slightly dark photo has richer colour. That's why the warm preset uses −0.3." },
    { q: "🍊 Too orange", a: "In Program AE switch White balance from Cloudy to Daylight. Or use Scene → Sunset. Indoors, use Auto.", why: "" },
    { q: "🧊 Too blue or cold", a: "White balance: Cloudy.", why: "Grey days and shade come out blue without it." },
    { q: "👤 Faces dark against a bright sky", a: "Force Flash, even in daylight. Stand 1 to 2 m away.", why: "Daytime flash is a big part of the digicam look. Or set Expo to Spot and aim at the face." },
    { q: "🌃 Night: the person is lit but the background is black", a: "Flash: Slow Sync. Hold very still, and ask them to stay still too.", why: "The flash lights the person while the shutter stays open longer for the lights behind them." },
    { q: "💥 Flash too harsh, faces look white", a: "Step back to about 2 m, or Exposure −0.3.", why: "Don't zoom in to make up for the distance: zooming lets in less light." },
    { q: "🌀 Blurry", a: "Half press, wait for green, then press fully. Both hands, elbows in. Fully zoomed out. In the dark, use flash so it doesn't need a slow shutter.", why: "Most blur here is camera shake, not focus." },
    { q: "🧂 Too grainy", a: "Lower ISO (400 or less) and add light: flash, or move to a brighter spot.", why: "Brightening a dark photo with Exposure adds grain too." },
    { q: "🏃 Moving people (dancing, kids, the club)", a: "Force Flash freezes them. For a burst, set Drive to Continuous.", why: "" },
    { q: "🎞️ Want it more vintage", a: "Cloudy white balance, Exposure −0.3, Colour Normal. Flash on for people.", why: "Skip Vivid: it looks more phone than digicam." },
  ],
  features: [
    { name: "Mode", what: "Auto lets the camera decide everything. Program AE lets you set white balance, ISO and exposure and remembers them. Scene picks a ready made look (Sunset, Night Landscape, Night Portrait…).", use: "Program AE for most things, Scene → Sunset when you're lazy in good light." },
    { name: "Exposure (EV)", what: "Overall brightness, in small steps. Minus makes it darker with richer colour, plus makes it brighter.", use: "Day: −0.3. Night: 0 to +0.3, with flash. Stay between −0.7 and +0.7." },
    { name: "ISO", what: "How sensitive the sensor is to light. Higher is brighter but grainier.", use: "Sun: Auto or 100 to 200. Indoors: 400. Night: 800 at most." },
    { name: "White balance", what: "Sets the colour tone. Daylight is neutral, Cloudy is warmer, Incandescent makes it cooler (it cancels out warm bulbs), Auto lets the camera guess.", use: "Cloudy for warm, Daylight if that's too orange, Auto indoors." },
    { name: "Expo (metering)", what: "Which part of the frame the camera reads to set brightness. AiAE reads the whole scene smartly, Center weights the middle, Spot reads only the very centre.", use: "Leave on AiAE. Spot for a face against a bright background." },
    { name: "Image size (16M)", what: "Resolution. 16M is the biggest and sharpest.", use: "Leave on 16M." },
    { name: "Cont. AF", what: "Keeps refocusing all the time, even before you press the button. Uses more battery and can hunt back and forth.", use: "Off." },
    { name: "Drive: Single / Continuous / Timer", what: "Single takes one photo per press. Continuous takes a quick burst. Self timer waits 2 or 10 seconds.", use: "Single normally. Continuous for movement. 2 second timer for night shots resting on something." },
    { name: "AF mode: Single AF / Multi AF", what: "Single AF focuses on the centre box. Multi AF lets the camera choose what to focus on.", use: "Single AF: put the subject in the middle, half press, then reframe if you want." },
    { name: "HDR", what: "Combines several shots to show more detail in bright and dark areas. Slower, can blur, and looks more phone than digicam.", use: "Off." },
    { name: "Colour", what: "Filters like Normal, Vivid, Sepia and black and white.", use: "Normal. The warmth should come from white balance, not a filter." },
    { name: "Flash", what: "Force Off never fires. Auto fires when it's dark. Force Flash always fires. Slow Sync fires but keeps the shutter open longer to show the background. Red eye fires twice to shrink pupils.", use: "Force Flash for people indoors and at night, Slow Sync for city lights behind them, Force Off for scenery." },
    { name: "Zoom", what: "5x optical zoom keeps quality. Past that the camera crops digitally and quality drops. Zooming also lets in less light.", use: "Stay zoomed out, especially at night. Walk closer instead." },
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
