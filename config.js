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
  // icon   = line icon shown on the left of the card:
  //          "camera", "browser", "home", "journal", "message", "mail" or "veya" (the Veya dot mark)
  // photo  = optional small square image, used only if there's no icon
  //          (delete the icon line to show the photo instead)
  // action: "form" makes the card open the enquiry form instead of a link
  links: [
    {
      title: "Content Creation Portfolio",
      detail: "Photography, visual storytelling and content creation.",
      url: "https://sairahgonzalez.oplex.ai",
      photo: { src: "images/cards/photo-26.jpg", alt: "Brunch spread with a latte and sourdough on a marble table" }
    },
    {
      title: "Web Design",
      detail: "Custom websites for hotels, cafés and restaurants.",
      url: "https://sairahgonzalez.oplex.ai/web-design",
      photo: { src: "images/cards/site-epsom-stays.jpg", alt: "Epsom Stays website homepage, seen at tablet width" }
    },
    {
      title: "Direct Booking Websites",
      detail: "Branded websites for Airbnb and holiday rental hosts.",
      url: "https://veya.oplex.ai",
      photo: { src: "images/cards/site-veya.jpg", alt: "Veya direct booking websites homepage, seen at tablet width" }
    },
    {
      title: "Blog",
      detail: "Travel stories, hospitality insights and behind the scenes.",
      // Replace with the blog's address when it's live (e.g. "https://veya.oplex.ai/blog").
      // While it says PLACEHOLDER, the card shows "Coming soon" and isn't clickable.
      url: "PLACEHOLDER_BLOG_URL",
      icon: "journal"
    },
    {
      title: "Work With Me",
      detail: "Tell me about your project and the services you need.",
      action: "form",
      icon: "message"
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

    // Web3Forms access key: enquiries are sent straight to your inbox in the
    // background, no email app needed. Get a free key at https://web3forms.com
    // (enter the email above; they email you the key) and paste it here.
    // This key is safe to be public: it can only send enquiries to you.
    // While this says PLACEHOLDER, the form falls back to opening the visitor's email app.
    web3formsKey: "3604bab0-0b8d-458e-a31a-68f61f48fa91",

    // Alternative: another form service URL, e.g. Formspree ("https://formspree.io/f/xxxx").
    // Only used if there's no Web3Forms key. Leave "" if not needed.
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
