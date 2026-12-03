/* ============================================================
   EDIT THIS FILE to change your text, links and photos.
   No other file needs touching for normal updates.

   Anything starting with "PLACEHOLDER" is not live yet:
   it shows faded on the page and is not clickable.
   Replace it with the real link when you have it.
   ============================================================ */
window.VEYA = {
  // ---------- Profile ----------
  name: "Sairah González",
  // Small uppercase line under your name. Leave "" to hide it.
  role: "Travel & Hospitality Creative",
  intro: "Helping hospitality brands get discovered & booked.",
  // Round photo. Put a square file in /images and write its path.
  portrait: "images/portrait.jpg",

  // ---------- Icons under the intro ----------
  // icon can be: instagram, facebook, tiktok, youtube, pinterest, linkedin, email
  // For email, write the address as the url (e.g. "hello@veya.com").
  // The email is written out in full on its own line under the icons;
  // tapping it copies it to the clipboard.
  socials: [
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/veya.diary" },
    { icon: "facebook",  label: "Facebook",  url: "https://www.facebook.com/share/19kARUA2YE/?mibextid=wwXIfr" },
    { icon: "tiktok",    label: "TikTok",    url: "https://www.tiktok.com/@sairahgonzalez" },
    { icon: "email",     label: "Email",     url: "sairah.gonzalezz@gmail.com" }
  ],

  // ---------- Link cards (shown in this order) ----------
  // title  = main text, detail = small grey line under it
  // url    = where the card goes (opens in a new tab)
  // photo  = small square image (320px square is plenty)
  // action: "form" makes the card open the enquiry form instead of a link
  links: [
    {
      title: "Content Creation Portfolio",
      detail: "Photography, visual storytelling and content creation.",
      url: "https://sairahgonzalez.oplex.ai",
      photo: { src: "images/cards/photo-24.jpg", alt: "Meadow path leading toward mountain peaks" }
    },
    {
      title: "Web Design",
      detail: "Custom websites for hotels, cafés and restaurants.",
      url: "https://sairahgonzalez.oplex.ai/web-design",
      photo: { src: "images/cards/photo-26.jpg", alt: "Brunch spread with a latte and sourdough on a marble table" }
    },
    {
      title: "Direct Booking Websites",
      detail: "Branded websites for Airbnb and holiday rental hosts.",
      url: "https://veya.oplex.ai",
      photo: { src: "images/cards/photo-21.jpg", alt: "Warm-lit lobby lounge with a floating staircase" }
    },
    {
      title: "Work With Me",
      detail: "Tell me about your project and the services you need.",
      action: "form",
      photo: { src: "images/cards/photo-15.jpg", alt: "Lunch on a terrace overlooking a mountain village" }
    }
  ],

  // ---------- Local preview only ----------
  // While previewing on your computer (localhost), links to these live
  // addresses open your local copies instead. Has no effect once live.
  localPreview: {
    "https://sairahgonzalez.oplex.ai": "http://localhost:5180"
  },

  // ---------- "Work With Me" enquiry form ----------
  form: {
    // Enquiries are sent to this address.
    email: "sairah.gonzalezz@gmail.com",
    emailSubject: "New enquiry via Veya",

    // Optional: to send enquiries in the background (without opening the
    // visitor's email app), paste a form-service URL here, e.g. from
    // Formspree ("https://formspree.io/f/xxxx"). Leave "" to use email.
    endpoint: "",

    // Tick-box options visitors can choose from (they can pick several).
    services: [
      "Content creation",
      "Photography",
      "Web design",
      "Direct booking website"
    ],
    thanks: "Thank you! I'll be in touch within a few days."
  }
};
