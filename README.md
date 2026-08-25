# 🌴 Savar Paradise Tours & Travels — Tour Management & Social Media Hub

A modern, responsive, production-quality travel agency website and promotional content management hub for **Savar Paradise Tours & Travels**.

Built with **pure HTML5, CSS3, and Vanilla JavaScript** — zero external frameworks or complicated backend setups required.

---

## 🌟 Key Features

* **Admin Panel / CMS Dashboard (`admin/`)**: Complete content management system for managing tours, images, agency settings, statistics, and booking inquiries without editing code.
* **Centralized Storage Layer (`js/storage.js`)**: Real-time sync between Admin Panel and Public Website with backup export/import and demo reset.
* **Social Media Caption Studio & 1-Click Copy**: Formatted promotional captions with emojis, hashtags, package highlights, dates, pricing, and phone numbers ready to copy and paste to Facebook/Instagram.
* **Google Drive Photo Album Integration**: Dedicated photo album links per tour package that open directly in a new tab.
* **Interactive Live Search & Multi-Filter Hub**: Search instantly by tour name, destination, category, or budget.
* **Live Departure Countdown Timers**: Digital countdown clock (`Days : Hours : Mins : Secs`) for all upcoming tours.
* **Fullscreen Photo Lightbox**: Interactive gallery with keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
* **Bilingual Support (EN / বাংলা)**: One-click instant language toggle between English and Bengali without reloading the page.
* **Tour Details Modal**: Full itinerary timeline, inclusions/exclusions checklist, transport, accommodation, and meeting points.
* **Direct Booking CTAs**: Quick WhatsApp booking with pre-filled message, direct phone call, and Messenger links.
* **Floating Contact Speed-Dial**: Accessible quick-action buttons on the bottom-right corner.

---

## 🚀 How to Run

### 1. Public Website
* Open `http://localhost:3000/index.html` or double click `index.html`.

### 2. Admin Panel & CMS Portal
* Open `http://localhost:3000/admin/login.html` (or click "Agency Admin Portal" in the website footer).
* **Demo Credentials**:
  * **Email**: `admin@savarparadise.com` (or `admin`)
  * **Password**: `admin123`
  * **Quick Auto-Fill**: Click the "Click here to auto-fill credentials" button on the login screen.

---

## 📁 File Structure

```text
SPTG/
│
├── index.html              # Public Website Single-Page Application
│
├── css/
│   └── style.css           # Public website styles, variables, animations & responsive layout
│
├── js/
│   ├── data.js             # Initial database seed, tour catalog, captions & translations
│   ├── storage.js          # Unified storage engine & real-time sync layer
│   └── app.js              # Public website controller (search, filters, modals, lightbox)
│
├── admin/                  # 🛡️ Standalone Admin Panel & CMS
│   ├── index.html          # Main Admin Dashboard single-page application
│   ├── login.html          # Admin login interface with route guard
│   ├── css/
│   │   ├── admin.css       # CMS Dashboard design system, tables, forms, and drawer
│   │   └── login.css       # Glassmorphic login page styling
│   ├── js/
│   │   ├── auth.js         # Authentication session manager & route protection
│   │   ├── tours.js        # Tour CRUD, multi-section builder, itinerary planner, preview
│   │   ├── gallery.js      # Photo gallery management
│   │   ├── captions.js     # Social media marketing studio & 1-click copy
│   │   ├── settings.js     # Agency profile, hero banner, statistics & messages
│   │   └── admin.js        # Main dashboard coordinator, KPI stats & backup engine
│   └── README.md           # Detailed Admin CMS manual & backend integration guide
│
├── images/
│   ├── logo.png            # Official circular travel badge logo
│   ├── hero-bg.svg         # Hero banner vector graphic
│   └── placeholder.svg     # Offline/fallback image
│
└── README.md               # Project documentation
```

---

## 🛠️ Admin Guide: How to Edit Website Content

All website content is managed from **`js/data.js`**. You do not need any coding knowledge to update tours or captions!

### 1. How to Add a New Tour
1. Open `js/data.js` in Notepad, VS Code, or any text editor.
2. Find the `const tours = [` list.
3. Copy one of the existing tour blocks from `{` to `},` and paste it at the top.
4. Give it a new `id` (e.g. `9`), and update the fields:

```javascript
{
    id: 9,
    title: "Cox's Bazar Weekend Tour",
    titleBn: "কক্সবাজার উইকেন্ড ট্যুর",
    destination: "Cox's Bazar",
    category: "Beach Tour",
    date: "2026-10-15",
    dateDisplay: "15 October 2026",
    duration: "2 Days / 1 Night",
    price: 1499,
    seatsTotal: 40,
    seatsAvailable: 20,
    status: "upcoming",
    isFeatured: true,
    badge: "Limited Seat Offer",

    mainImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    images: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    ],

    driveLink: "https://drive.google.com/drive/folders/YOUR_GOOGLE_DRIVE_FOLDER_ID",

    transportation: "AC Tourist Coach (Dhaka ⇄ Cox's Bazar)",
    accommodation: "3-Star Deluxe Hotel (Near Beach)",
    meals: "Breakfast, Lunch, Dinner with Sea Fish",
    meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

    description: "Enjoy the sea waves and golden sunset of Cox's Bazar with our special weekend package.",
    
    highlights: [
        "Laboni Beach Sunset",
        "Inani Coral Beach & Marine Drive Ride",
        "Delicious Seafood Dinner"
    ],

    includes: [
        "AC Bus Round Trip",
        "Hotel Accommodation",
        "All Scheduled Meals"
    ],

    excludes: [
        "Personal Shopping & Water Sports"
    ],

    itinerary: [
        {
            day: "Day 01",
            title: "Departure & Beach Fun",
            activities: [
                "Gathering at Savar Bus Stand",
                "Hotel check-in and lunch",
                "Marine Drive ride and sunset"
            ]
        },
        {
            day: "Day 02",
            title: "Sunrise & Return",
            activities: [
                "Morning beach walk and shopping",
                "Return bus to Dhaka"
            ]
        }
    ],

    caption: `🌊 COX'S BAZAR SPECIAL TOUR 🌴

🏖️ Escape routine and enjoy Cox's Bazar with Savar Paradise Tours & Travels!

📅 Date: 15 October 2026
⏳ Duration: 2 Days / 1 Night
💰 Package: ৳1499 Only

✨ Highlights:
✔ AC Transport (Dhaka ⇄ Cox's Bazar)
✔ Hotel Accommodation
✔ Sea Fish Feast & Marine Drive

📞 Booking & Info:
☎ 01855-986111
🏢 Savar City Centre, Dhaka

#SavarParadise #CoxsBazar #BangladeshTravel`,

    hashtags: ["#SavarParadise", "#CoxsBazar", "#BangladeshTravel"]
}
```

---

### 2. How to Change Tour Price and Date
In `js/data.js`, find your tour and update:
```javascript
price: 1299,
date: "2026-09-15", // Used for the countdown timer (Format: YYYY-MM-DD)
dateDisplay: "15 September 2026",
```

---

### 3. How to Add or Change Google Drive Photo Album Links
In `js/data.js`, update the `driveLink` property of any tour:
```javascript
driveLink: "https://drive.google.com/drive/folders/1CoxBazarSavarParadiseAlbumDemo2026?usp=sharing"
```
> **Note**: If a tour does not have a Google Drive album yet, leave it empty:
> `driveLink: ""`
> The "View Full Photo Album" button will automatically and cleanly disappear for that tour.

---

### 4. How to Edit Social Media Promotional Captions
In `js/data.js`, edit the text inside the backticks (` `):
```javascript
caption: `🌊 COX'S BAZAR RELAX TOUR 🌴

🏖️ Enjoy the beauty of Cox's Bazar!
💰 Package: ৳1299
📞 Booking: 01855-986111

#SavarParadise #TravelBD`
```
All emojis, line breaks, bullet points, and formatting will be preserved and copied directly to the clipboard when clicking the **"📋 Copy Caption"** button.

---

### 5. How to Change Agency Phone, WhatsApp, and Office Address
In `js/data.js`, find the `agencyInfo` section at the top:
```javascript
const agencyInfo = {
    phone: "01855986111",
    phoneDisplay: "+880 1855-986111",
    whatsappNumber: "8801855986111",
    email: "info@savarparadise.com",
    address: "Savar City Centre (Level 4), Savar Bus Stand, Dhaka - 1340, Bangladesh",
    
    socialLinks: {
        facebook: "https://facebook.com/your-facebook-page",
        instagram: "https://instagram.com/your-instagram",
        messenger: "https://m.me/your-messenger",
        whatsapp: "https://wa.me/8801855986111",
        youtube: "https://youtube.com/@your-channel",
        googleMap: "https://www.google.com/maps/place/Bangladesh+Paradise+Tours+%26+Travels/@23.8517286,90.2590041,65m/data=!3m2!1e3!5s0x3755ebd399c90bf5:0x83cafca7e98bc57e!4m14!1m7!3m6!1s0x3755ebd3a31fc6e1:0xe55aca4d05ef4fa2!2sSavar+New+Market!8m2!3d23.8506918!4d90.259203!16s%2Fg%2F1hd_v9m3t!3m5!1s0x3755eb00487beb8b:0x52c7f4b8f981df86!8m2!3d23.8519028!4d90.2591577!16s%2Fg%2F11zktb7ycc?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D"
    }
};
```

---

### 6. How to Edit Live Statistics
In `js/data.js`, update the numbers in `agencyStats`:
```javascript
const agencyStats = [
    { id: 1, value: 50, suffix: "+", label: "Tours Organized", labelBn: "সফল ট্যুর", icon: "route" },
    { id: 2, value: 1200, suffix: "+", label: "Happy Travelers", labelBn: "সন্তুষ্ট পর্যটক", icon: "users" },
    { id: 3, value: 25, suffix: "+", label: "Destinations", labelBn: "দর্শনীয় স্থান", icon: "map-pin" },
    { id: 4, value: 6, suffix: "+", label: "Years Experience", labelBn: "বছরের অভিজ্ঞতা", icon: "award" }
];
```

---

### 7. How to Customize Colors
In `css/style.css`, customize the CSS variables in the `:root` block:
```css
:root {
    --primary: #0b7a4b;       /* Forest Green */
    --secondary: #0f9d8a;     /* Teal / Ocean Green */
    --accent: #f59e0b;        /* Sunset Gold / Amber */
    --ocean: #0284c7;         /* Sky / Ocean Blue */
    --dark: #0d1e17;          /* Emerald Slate Dark */
    --bg-main: #f7faf8;       /* Soft Light Background */
}
```

---

## 🌐 Free Deployment Guide

### Deploy on GitHub Pages
1. Create a new GitHub repository named `savar-paradise`.
2. Upload all files (`index.html`, `css/`, `js/`, `images/`, `README.md`).
3. Go to **Settings** → **Pages** → under **Branch**, select `main` and `/ (root)` → click **Save**.
4. Your website is live at `https://<your-username>.github.io/savar-paradise/`.

### Deploy on Netlify (Drag & Drop)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `SPTG` folder.
3. Your site goes live instantly with a free SSL certificate!

### Deploy on Vercel
1. Install Vercel CLI: `npm i -g vercel` or import your GitHub repository into [Vercel Dashboard](https://vercel.com).
2. Click **Deploy**.

---

## 🔒 Security & Browser Compatibility

* Works on **Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera**, and all modern mobile browsers (iOS & Android).
* Safe external links with `rel="noopener noreferrer"`.
* Zero external script vulnerabilities or unauthenticated backend dependencies.
* Fallback SVG images for missing or broken image URLs.

---

## 📄 License & Attribution

&copy; 2026 **Savar Paradise Tours & Travels**. All rights reserved.
Developed for commercial tour management and social media marketing.
