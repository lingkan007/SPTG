/**
 * ==============================================================================
 * SAVAR PARADISE TOURS & TRAVELS — CENTRAL DATA MANAGEMENT HUB
 * ==============================================================================
 * 
 * 💡 ADMIN GUIDE FOR NON-PROGRAMMERS:
 * ------------------------------------------------------------------------------
 * How to EDIT or ADD information without touching code:
 * 
 * 1. TO ADD A NEW TOUR:
 *    - Copy an entire tour block (from `{` to `},`) inside the `tours` array.
 *    - Paste it at the top of the array.
 *    - Change the `id` to a new unique number (e.g., 9, 10, 11).
 *    - Update the `title`, `destination`, `category`, `price`, `date`, etc.
 * 
 * 2. TO UPDATE PRICES OR DATES:
 *    - Locate the tour by its title or ID.
 *    - Change `price: 1299` to your new price.
 *    - Change `date: "2026-09-15"` (Format: YYYY-MM-DD).
 * 
 * 3. TO ADD GOOGLE DRIVE PHOTO ALBUMS:
 *    - Paste your Google Drive folder link in `driveLink: "https://drive.google.com/..."`
 *    - If you don't have a drive link yet, leave it as `driveLink: ""` and the button
 *      will automatically hide cleanly.
 * 
 * 4. TO UPDATE SOCIAL MEDIA CAPTIONS:
 *    - Edit the text inside the `caption: \` ... \`` backticks.
 *    - All emojis, bullet points, and line breaks are preserved automatically!
 * 
 * 5. TO UPDATE AGENCY PHONE & SOCIAL LINKS:
 *    - Edit the `agencyInfo` object below.
 * ==============================================================================
 */

// ==============================================================================
// 1. AGENCY GENERAL INFORMATION & SOCIAL LINKS
// ==============================================================================
const agencyInfo = {
    name: "Savar Paradise",
    subtitle: "Tours & Travels",
    tagline: "Discover. Explore. Experience.",
    taglineBn: "আবিষ্কার করুন। ঘুরে দেখুন। অভিজ্ঞতা নিন।",
    shortBio: "Your trusted travel partner in Savar, Dhaka. Crafting unforgettable, safe, and premium group & family travel experiences across Bangladesh and beyond since 2020.",
    phone: "01855986111",
    phoneDisplay: "+880 1855-986111",
    whatsappNumber: "8801855986111",
    whatsappMessage: "Hello Savar Paradise! I want to inquire about a tour package.",
    email: "info@savarparadise.com",
    address: "Savar City Centre (Level 4), Savar Bus Stand, Dhaka - 1340, Bangladesh",
    officeHours: "Saturday – Thursday: 10:00 AM – 09:00 PM (Friday Closed / Online Support Active)",
    
    // Social Media Links (Replace with real URLs when available)
    socialLinks: {
        facebook: "https://facebook.com/#savarparadise",
        instagram: "https://instagram.com/#savarparadise",
        messenger: "https://m.me/#savarparadise",
        whatsapp: "https://wa.me/8801855986111?text=Hello%20Savar%20Paradise!%20I%20am%20interested%20in%20a%20tour",
        youtube: "https://youtube.com/#savarparadise",
        googleMap: "https://www.google.com/maps/place/Bangladesh+Paradise+Tours+%26+Travels/@23.8517286,90.2590041,65m/data=!3m2!1e3!5s0x3755ebd399c90bf5:0x83cafca7e98bc57e!4m14!1m7!3m6!1s0x3755ebd3a31fc6e1:0xe55aca4d05ef4fa2!2sSavar+New+Market!8m2!3d23.8506918!4d90.259203!16s%2Fg%2F1hd_v9m3t!3m5!1s0x3755eb00487beb8b:0x52c7f4b8f981df86!8m2!3d23.8519028!4d90.2591577!16s%2Fg%2F11zktb7ycc?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D"
    }
};

// ==============================================================================
// 2. AGENCY LIVE STATISTICS
// ==============================================================================
const agencyStats = [
    { id: 1, value: 50, suffix: "+", label: "Tours Organized", labelBn: "সফল ট্যুর", icon: "route" },
    { id: 2, value: 1200, suffix: "+", label: "Happy Travelers", labelBn: "সন্তুষ্ট পর্যটক", icon: "users" },
    { id: 3, value: 25, suffix: "+", label: "Destinations", labelBn: "দর্শনীয় স্থান", icon: "map-pin" },
    { id: 4, value: 6, suffix: "+", label: "Years Experience", labelBn: "বছরের অভিজ্ঞতা", icon: "award" },
    { id: 5, value: 4.9, suffix: "★", label: "Customer Rating", labelBn: "গ্রাহক সন্তুষ্টি", icon: "star" }
];

// ==============================================================================
// 3. TOUR CATEGORIES (Day Tour & Relax Tour)
// ==============================================================================
const tourCategories = [
    { id: "all", name: "All Tours", nameBn: "সকল ট্যুর", icon: "compass" },
    { id: "Day Tour", name: "Day Tour", nameBn: "ডে ট্যুর", icon: "sun" },
    { id: "Relax Tour", name: "Relax Tour", nameBn: "রিলাক্স ট্যুর", icon: "spa" }
];

// ==============================================================================
// 4. AVAILABLE DESTINATIONS (For filter pills)
// ==============================================================================
const tourDestinations = [
    "All",
    "Cox's Bazar",
    "Sajek Valley",
    "Bandarban",
    "Sylhet",
    "Sreemangal",
    "Sundarbans",
    "Saint Martin",
    "Tanguar Haor"
];

// ==============================================================================
// 5. MASTER TOUR DATABASE (Central Content Hub)
// ==============================================================================
const tours = [
    // --------------------------------------------------------------------------
    // TOUR 1: COX'S BAZAR
    // --------------------------------------------------------------------------
    {
        id: 1,
        title: "Cox's Bazar Relax & Marine Drive Tour",
        titleBn: "কক্সবাজার রিলাক্স ও মেরিন ড্রাইভ ট্যুর",
        destination: "Cox's Bazar",
        destinationBn: "কক্সবাজার",
        category: "Relax Tour",
        categoryBn: "রিলাক্স ট্যুর",
        date: "2026-09-15",
        dateDisplay: "15 September 2026",
        dateDisplayBn: "১৫ সেপ্টেম্বর ২০২৬",
        duration: "2 Days / 1 Night",
        durationBn: "২ দিন / ১ রাত",
        price: 1299,
        originalPrice: 1699,
        seatsTotal: 40,
        seatsAvailable: 12,
        status: "upcoming", // "upcoming", "featured", "completed"
        isFeatured: true,
        badge: "Special Budget Offer",
        badgeBn: "স্পেশাল অফার",

        mainImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1CoxBazarSavarParadiseAlbumDemo2026?usp=sharing",

        transportation: "AC Hino 1J Tourist Bus (Dhaka ⇄ Cox's Bazar)",
        accommodation: "3-Star Deluxe Hotel (Near Kolatoli Beach - 4 Person Sharing)",
        meals: "1 Breakfast, 1 Lunch, 1 Dinner (Including Fresh Seafood)",
        meetingPoint: "Savar Bus Stand / Gabtoli / Arambagh Counter, Dhaka",

        description: "Escape the bustling city life and immerse yourself in the soothing waves of the world's longest natural sea beach. Experience a breathtaking sunset on the golden sands of Laboni Point, cruise down the picturesque Marine Drive road between azure ocean waves and green hills, and enjoy authentic seafood with fellow travelers in complete comfort and safety.",
        
        highlights: [
            "World's longest natural sea beach exploration",
            "Scenic Marine Drive open-roof Chander Gari cruise",
            "Mesmerizing sunset at Inani Coral Beach & Himchari Hilltop",
            "Complimentary Beach Football, Frisbee & Evening Acoustic Hangout",
            "Hassle-free AC transportation and comfortable beachfront stay"
        ],

        includes: [
            "Dhaka — Cox's Bazar — Dhaka AC Tourist Coach transportation",
            "1 Night hotel accommodation in Kolatoli area",
            "Meals: 1 Breakfast, 1 Traditional Sea Fish Lunch, 1 Special Dinner",
            "Local sightseeing transport for Marine Drive & Himchari",
            "Experienced Tour Manager & 24/7 dedicated support from Savar Paradise team"
        ],

        excludes: [
            "Personal water sports, parasailing, and speed boat charges",
            "Highway break foods & soft drinks",
            "Any medical emergencies or expenses not mentioned in inclusion"
        ],

        itinerary: [
            {
                day: "Day 00",
                title: "Journey Towards The Ocean",
                activities: [
                    "09:30 PM: Gathering at Savar Bus Stand / Gabtoli Counter",
                    "10:30 PM: Departure towards Cox's Bazar via Highway with a short refreshment break at Cumilla",
                    "Overnight journey on comfortable AC tourist coach"
                ]
            },
            {
                day: "Day 01",
                title: "Arrival, Sea Waves & Sunset at Inani",
                activities: [
                    "07:30 AM: Arrival at Cox's Bazar & Welcome Breakfast",
                    "11:00 AM: Hotel check-in, freshen up, and beach leisure time",
                    "01:30 PM: Traditional lunch with fresh Rupchanda and Coral fish",
                    "03:30 PM: Chander Gari tour along Marine Drive, Himchari Waterfall & Inani Coral Beach",
                    "06:30 PM: Romantic sunset viewing on Inani Beach",
                    "09:00 PM: Delicious dinner & evening beach breeze hangout"
                ]
            },
            {
                day: "Day 02",
                title: "Sunrise, Beach Fun & Return Journey",
                activities: [
                    "06:30 AM: Morning walk & photography at Kolatoli/Laboni Beach",
                    "08:30 AM: Breakfast at hotel",
                    "10:00 AM: Beach bath, photography, and Burmese Market souvenir shopping",
                    "01:00 PM: Hotel check-out and delicious lunch",
                    "08:00 PM: Boarding return AC bus back to Dhaka",
                    "Next morning reach Savar/Dhaka with unforgettable memories"
                ]
            }
        ],

        importantNotes: [
            "Please bring your original NID / Student ID card.",
            "Room sharing: 4 persons per room (Double bed). Couple room available with additional ৳1,000 charge.",
            "Booking confirmed upon 50% advance payment.",
            "Smoking and alcohol are strictly prohibited inside the tour vehicle."
        ],

        caption: `🌊 COX'S BAZAR RELAX TOUR 🌴

🏖️ Escape from the routine and enjoy the endless beauty of Cox's Bazar with Savar Paradise Tours & Travels!

📅 Date: 15 September 2026
⏳ Duration: 2 Days / 1 Night
💰 Package: ৳1299 Only (All Inclusive!)
👥 Seats Left: 12 Seats Only

✨ Package Highlights:
✔ Comfortable AC Tourist Coach (Dhaka ⇄ Cox's Bazar)
✔ Standard Hotel Accommodation near Beach
✔ Delicious Meals & Traditional Sea Fish Feast
✔ Scenic Marine Drive & Inani Beach Sightseeing
✔ 24/7 Experienced Tour Guide Support

📞 Booking & Information:
☎ 01855-986111
💬 WhatsApp: wa.me/8801855986111
🏢 Office: Savar City Centre (Level 4), Savar Bus Stand, Dhaka

#SavarParadise #CoxsBazarTour #BangladeshTravel #BeachVibes #TravelWithParadise #TourBD`,

        hashtags: ["#SavarParadise", "#CoxsBazarTour", "#BangladeshTravel", "#BeachVibes", "#TravelBD", "#BudgetTravel"]
    },

    // --------------------------------------------------------------------------
    // TOUR 2: SAJEK VALLEY
    // --------------------------------------------------------------------------
    {
        id: 2,
        title: "Sajek Valley Kingdom of Clouds Tour",
        titleBn: "সাজেক ভ্যালি মেঘের রাজ্য ভ্রমণ",
        destination: "Sajek Valley",
        destinationBn: "সাজেক ভ্যালি",
        category: "Relax Tour",
        categoryBn: "রিলাক্স ট্যুর",
        date: "2026-09-28",
        dateDisplay: "28 September 2026",
        dateDisplayBn: "২৮ সেপ্টেম্বর ২০২৬",
        duration: "3 Days / 2 Nights",
        durationBn: "৩ দিন / ২ রাত",
        price: 4500,
        originalPrice: 5200,
        seatsTotal: 30,
        seatsAvailable: 8,
        status: "upcoming",
        isFeatured: true,
        badge: "Most Popular",
        badgeBn: "জনপ্রিয়",

        mainImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1SajekValleySavarParadiseAlbumDemo2026?usp=sharing",

        transportation: "AC Bus (Dhaka ⇄ Khagrachari) + 4x4 Chander Gari Mountain Jeep",
        accommodation: "Premium Wooden Hill Cottage on Sajek Ridge with Balcony View",
        meals: "All Meals Included: 3 Breakfasts, 3 Lunches, 2 Dinners (Bamboo Chicken & BBQ)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "Wake up literally surrounded by floating white clouds outside your bedroom balcony! Sajek Valley, known as the Queen of Hills in Bangladesh, offers dramatic mountainous horizons, lush greenery, serene indigenous villages, vibrant star-filled skies, and the legendary Khagrachari mysterious Alutila Cave.",
        
        highlights: [
            "Unmatched Cloud-touching sunrise from Konglak & Helipad points",
            "Authentic Bamboo Chicken & Mountain BBQ Dinner under the stars",
            "Exciting Chander Gari mountain rollercoaster ride through the hill tracks",
            "Exploration of prehistoric Alutila Cave, Risang Waterfall & Tareng Hill",
            "Stay in top-rated cliffside wooden eco-resort with panoramic valley view"
        ],

        includes: [
            "Round-trip AC Bus tickets (Dhaka ⇄ Khagrachari)",
            "Chander Gari mountain jeep reserve for 3 full days including military escort",
            "2 Nights eco-resort accommodation in Sajek Valley",
            "All daily meals (Breakfast, Lunch, Dinner with special Bamboo Chicken & BBQ)",
            "All entrance tickets, military escort toll, and experienced hill tour guides"
        ],

        excludes: [
            "Any personal shopping, mineral water during transit",
            "Anything not specifically included above"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Khagrachari to Sajek Cloud Realm",
                activities: [
                    "06:30 AM: Arrival at Khagrachari town, freshen up, and breakfast",
                    "09:30 AM: Boarding Chander Gari for Sajek Valley under Army Escort from Dighinala",
                    "01:00 PM: Check-in at Sajek wooden eco-resort & traditional Pahari lunch",
                    "04:30 PM: Sunset viewing from Sajek Helipad & Ruilui Para village tour",
                    "08:30 PM: Mountain BBQ dinner and acoustic music gathering"
                ]
            },
            {
                day: "Day 02",
                title: "Konglak Peak & Cloud Inversion",
                activities: [
                    "05:30 AM: Sunrise excursion to Konglak Peak (the highest peak in Sajek)",
                    "08:30 AM: Breakfast at resort with valley views",
                    "11:00 AM: Leisure time, cloud photography, and local Lusai tribe interactions",
                    "01:30 PM: Special lunch with famous Bamboo Chicken",
                    "05:00 PM: Sunset from Helipad 2 and stargazing night walk",
                    "08:30 PM: Dinner and rest"
                ]
            },
            {
                day: "Day 03",
                title: "Risang Waterfall & Alutila Cave Adventure",
                activities: [
                    "07:30 AM: Breakfast & checkout from Sajek Valley with morning Army Escort",
                    "12:00 PM: Thrilling torchlight walk through mysterious Alutila Cave",
                    "02:00 PM: Lunch at traditional System Restaurant Khagrachari",
                    "03:30 PM: Swimming and leisure at Risang Waterfall & Tareng viewpoint",
                    "08:30 PM: Boarding return AC bus to Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Electricity in Sajek is generator/solar powered; bring power banks.",
            "Airtel/Robi and Teletalk networks work best in Sajek Valley.",
            "Valid photo ID is required for army checkposts."
        ],

        caption: `☁️ SAJEK VALLEY KINGDOM OF CLOUDS TOUR 🏔️

🌄 Touch the clouds and breathe the fresh mountain air with Savar Paradise Tours & Travels!

📅 Date: 28 September 2026
⏳ Duration: 3 Days / 2 Nights
💰 Package Price: ৳4500 Only
👥 Available Seats: 8 Seats Left

✨ Tour Highlights:
✔ AC Highway Bus + 4x4 Chander Gari Mountain Jeep
✔ Premium Wooden Resort Stay on Sajek Ridge
✔ Cloud Sunset from Helipad & Sunrise from Konglak Peak
✔ Famous Bamboo Chicken & Bonfire Night BBQ
✔ Alutila Cave Exploration & Risang Waterfall

📞 Book Your Seat Today:
☎ 01855-986111
💬 WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar City Centre, Dhaka

#SajekValley #KingdomOfClouds #SavarParadise #HillTour #Khagrachari #BangladeshTravel`,

        hashtags: ["#SajekValley", "#KingdomOfClouds", "#SavarParadise", "#HillTour", "#TravelBangladesh", "#EcoTourism"]
    },

    // --------------------------------------------------------------------------
    // TOUR 3: BANDARBAN
    // --------------------------------------------------------------------------
    {
        id: 3,
        title: "Bandarban Nilgiri & Nafakhum Expedition",
        titleBn: "বান্দরবান নীলগিরি ও নাফাখুম এক্সপিডিশন",
        destination: "Bandarban",
        destinationBn: "বান্দরবান",
        category: "Relax Tour",
        categoryBn: "রিলাক্স ট্যুর",
        date: "2026-10-12",
        dateDisplay: "12 October 2026",
        dateDisplayBn: "১২ অক্টোবর ২০২৬",
        duration: "4 Days / 3 Nights",
        durationBn: "৪ দিন / ৩ রাত",
        price: 5200,
        originalPrice: 6000,
        seatsTotal: 25,
        seatsAvailable: 7,
        status: "upcoming",
        isFeatured: true,
        badge: "Adventure Special",
        badgeBn: "রোমাঞ্চকর স্পেশাল",

        mainImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1BandarbanNilgiriSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Bus (Dhaka ⇄ Bandarban) + Reserved 4x4 Chander Gari + Remakri Boat",
        accommodation: "Quality Hilltop Resort in Bandarban & Traditional Eco Cottage in Thanchi",
        meals: "All meals included (Breakfast, Lunch, Dinner, Tribal Food Experience)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "An ultimate adrenaline and nature lover's dream! Stand high above the clouds at Nilgiri resort, gaze down at the serpentine Sangu River from Nilachal, boat across the crystal turquoise gorges of Tindu, and trek to the magnificent Nafakhum—the 'Niagara of Bangladesh'.",
        
        highlights: [
            "Mesmerizing cloud sea and 360° hill panoramic view from Nilgiri",
            "Boating through colossal rock formations at Tindu & Boro Pathor",
            "Trekking along the Remakri river canal to the mighty Nafakhum waterfall",
            "Sunset at Golden Temple (Buddha Dhatu Jadi) & Nilachal viewpoint",
            "Safe, army-registered adventure with seasoned indigenous guides"
        ],

        includes: [
            "Dhaka ⇄ Bandarban AC Bus transport",
            "3 Nights accommodation (Resort + Eco Lodge)",
            "Chander Gari for full Bandarban & Thanchi tour",
            "Boat fare for Sangu River & Remakri journey",
            "All meals, forest guide fees, and tourist taxes"
        ],

        excludes: [
            "Personal porter fees",
            "Any emergency expenses due to weather or natural roadblocks"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Bandarban City, Nilachal & Golden Temple",
                activities: [
                    "07:00 AM: Arrival in Bandarban & hotel check-in",
                    "09:30 AM: Visit to Golden Temple & Meghla Tourism Complex",
                    "01:30 PM: Lunch with traditional indigenous dishes",
                    "04:00 PM: Sunset from picturesque Nilachal (Tiger Hill)",
                    "08:30 PM: Dinner and tour briefing"
                ]
            },
            {
                day: "Day 02",
                title: "Nilgiri Clouds & Journey to Thanchi",
                activities: [
                    "05:30 AM: Scenic mountain drive to Nilgiri for sunrise over clouds",
                    "10:00 AM: Travel through Chimbuk Hill to Thanchi",
                    "01:30 PM: Lunch at Thanchi bazar",
                    "03:30 PM: Boat cruise down the Sangu River to Remakri village",
                    "08:00 PM: Night stay at indigenous wooden cottage by the river"
                ]
            },
            {
                day: "Day 03",
                title: "Nafakhum Waterfall Trekking",
                activities: [
                    "06:30 AM: Trek along the Remakri canal towards Nafakhum Waterfall",
                    "09:30 AM: Enjoying the roaring beauty of Nafakhum & swimming",
                    "01:30 PM: Lunch back at Remakri village",
                    "03:30 PM: Return boat journey to Thanchi",
                    "08:30 PM: Celebration dinner & overnight stay"
                ]
            }
        ],

        importantNotes: [
            "Moderate trekking required for Nafakhum (good walking shoes recommended).",
            "National ID photocopy is required for Thanchi BGB registration.",
            "Life jackets are provided and compulsory during all boat rides."
        ],

        caption: `🏔️ BANDARBAN NILGIRI & NAFAKHUM EXPEDITION 🌊

🌿 Conquer the peaks and explore the roaring beauty of Nafakhum with Savar Paradise Tours & Travels!

📅 Date: 12 October 2026
⏳ Duration: 4 Days / 3 Nights
💰 Package: ৳5200 Only
👥 Limited Seats: 7 Seats Left

✨ Highlights:
✔ AC Transport + 4x4 Mountain Jeep + Remakri Boat
✔ Stand above the clouds at Nilgiri Peak
✔ Trek to the mighty Nafakhum Waterfall
✔ Experience magical Nilachal & Sangu River Gorges
✔ Safe & Guided by Certified Hill Tour Guides

📞 Book Now:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar, Dhaka

#Bandarban #Nilgiri #Nafakhum #AdventureBD #SavarParadise #TrekkingBD`,

        hashtags: ["#Bandarban", "#Nilgiri", "#Nafakhum", "#AdventureBD", "#SavarParadise", "#ExploreBangladesh"]
    },

    // --------------------------------------------------------------------------
    // TOUR 4: SYLHET (RATARGUL & JAFLONG)
    // --------------------------------------------------------------------------
    {
        id: 4,
        title: "Sylhet Ratargul, Bisnakhandi & Jaflong Nature Tour",
        titleBn: "সিলেট রাতারগুল, বিছনাকান্দি ও জাফলং ট্যুর",
        destination: "Sylhet",
        destinationBn: "সিলেট",
        category: "Day Tour",
        categoryBn: "ডে ট্যুর",
        date: "2026-10-24",
        dateDisplay: "24 October 2026",
        dateDisplayBn: "২৪ অক্টোবর ২০২৬",
        duration: "2 Days / 1 Night",
        durationBn: "২ দিন / ১ রাত",
        price: 3800,
        originalPrice: 4400,
        seatsTotal: 35,
        seatsAvailable: 15,
        status: "upcoming",
        isFeatured: true,
        badge: "Nature Escape",
        badgeBn: "প্রকৃতি ভ্রমণ",

        mainImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1SylhetRatargulSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Tourist Coach (Dhaka ⇄ Sylhet) + Reserved Trawler / Microbus",
        accommodation: "3-Star Hotel in Sylhet City Centre (Zindabazar)",
        meals: "2 Breakfasts, 2 Lunches, 1 Dinner (Including Authentic Sylheti Beef & Shatkora)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "Immerse yourself in the serene greenery of Bangladesh's Amazon—the Ratargul Freshwater Swamp Forest. Marvel at the cascading mountain springs where the Meghalaya hills meet Bangladesh at Bisnakhandi, and walk through the sprawling tea estates and crystal waters of Jaflong.",
        
        highlights: [
            "Country boat ride inside the dense canopy of Ratargul Swamp Forest",
            "Breathtaking mountain spring streams and crystal waters at Bisnakhandi",
            "Scenic Jaflong & Khasia Punji tribal lifestyle tour",
            "Famous Hazrat Shah Jalal (R) Mazar Ziarat & shopping for Monipuri shawls",
            "Authentic Sylheti culinary experience featuring legendary Shatkora Beef"
        ],

        includes: [
            "Dhaka ⇄ Sylhet AC Coach service",
            "1 Night hotel accommodation in Sylhet",
            "All internal transport (Microbus/Jeep/Trawler boat)",
            "All meals and forest entry permits"
        ],

        excludes: [
            "Monipuri handicraft and tea purchases",
            "Personal expenses"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Ratargul Swamp Forest & Bisnakhandi",
                activities: [
                    "06:30 AM: Arrival in Sylhet city & breakfast",
                    "08:30 AM: Trawler boat ride through submerged trees in Ratargul Swamp Forest",
                    "01:30 PM: Lunch near Gowainghat",
                    "03:00 PM: Enjoying cold mountain water streams at Bisnakhandi",
                    "07:30 PM: Return to hotel, dinner with Shatkora Beef, and evening city stroll"
                ]
            },
            {
                day: "Day 02",
                title: "Jaflong, Tea Gardens & Return",
                activities: [
                    "07:30 AM: Breakfast at hotel",
                    "09:00 AM: Scenic drive to Jaflong Zero Point & Piyain River",
                    "11:30 AM: Visit to Khasia tribal village and organic betel leaf gardens",
                    "02:00 PM: Delicious lunch and tea garden photography",
                    "05:00 PM: Hazrat Shah Jalal (R) Mazar visit & Monipuri handicraft market",
                    "09:00 PM: Boarding return AC bus to Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Life jackets are provided during boat trips.",
            "Waterproof pouch for phones/cameras is recommended for Bisnakhandi."
        ],

        caption: `🌿 SYLHET RATARGUL, BISNAKHANDI & JAFLONG NATURE TOUR 🚣‍♂️

🍃 Discover the fresh waters, green mountains, and peaceful tea gardens with Savar Paradise Tours & Travels!

📅 Date: 24 October 2026
⏳ Duration: 2 Days / 1 Night
💰 Package: ৳3800 Only
👥 Seats Available: 15 Seats

✨ Package Includes:
✔ Dhaka ⇄ Sylhet AC Tourist Coach
✔ 3-Star Hotel Stay in Sylhet City
✔ Ratargul Swamp Forest Boat Safari
✔ Bisnakhandi Mountain Springs & Jaflong
✔ All Meals + Famous Sylheti Shatkora Beef

📞 Quick Booking:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar, Dhaka

#SylhetTour #Ratargul #Bisnakhandi #Jaflong #SavarParadise #NatureLovers #TravelBD`,

        hashtags: ["#SylhetTour", "#Ratargul", "#Bisnakhandi", "#Jaflong", "#SavarParadise", "#NatureBD"]
    },

    // --------------------------------------------------------------------------
    // TOUR 5: SREEMANGAL
    // --------------------------------------------------------------------------
    {
        id: 5,
        title: "Sreemangal Tea Capital & Lawachara Forest Tour",
        titleBn: "শ্রীমঙ্গল চায়ের রাজধানী ও লাউয়াছড়া ট্যুর",
        destination: "Sreemangal",
        destinationBn: "শ্রীমঙ্গল",
        category: "Day Tour",
        categoryBn: "ডে ট্যুর",
        date: "2026-11-05",
        dateDisplay: "05 November 2026",
        dateDisplayBn: "০৫ নভেম্বর ২০২৬",
        duration: "2 Days / 1 Night",
        durationBn: "২ দিন / ১ রাত",
        price: 2900,
        originalPrice: 3500,
        seatsTotal: 30,
        seatsAvailable: 18,
        status: "upcoming",
        isFeatured: false,
        badge: "Family Friendly",
        badgeBn: "পারিবারিক",

        mainImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1SreemangalSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Tourist Bus / Reserved HiAce Microbus",
        accommodation: "Serene Eco Tea Resort with swimming pool and garden",
        meals: "2 Breakfasts, 2 Lunches, 1 Dinner (Including Famous Nilkantha 7-Layer Tea)",
        meetingPoint: "Savar Bus Stand / Gabtoli / Uttara, Dhaka",

        description: "Recharge your mind in the calming green carpet of Sreemangal—the Tea Capital of Bangladesh. Walk under towering rainforest canopies at Lawachara National Park in search of rare hoolock gibbons, cruise along the lotus-covered Madhabpur Lake, and taste the famous 7-layer tea.",
        
        highlights: [
            "Endless rolling green tea gardens & photo sessions in traditional tea-picker attire",
            "Guided wildlife canopy trail inside Lawachara National Park",
            "Sunset at lotus-covered Madhabpur Lake surrounded by rolling hills",
            "Tasting the world-famous Seven Layer Tea at Nilkantha Tea Cabin",
            "Relaxing stay at an eco-resort with fresh nature ambiance"
        ],

        includes: [
            "Round-trip AC transport from Dhaka",
            "1 Night eco-resort stay in Sreemangal",
            "All delicious meals + 7-layer tea treat",
            "Forest entry and national park guide charges"
        ],

        excludes: [
            "Personal shopping (organic tea, pineapple, 7-layer tea extra orders)",
            "Personal tips and laundry"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Tea Gardens, Madhabpur Lake & 7-Layer Tea",
                activities: [
                    "06:30 AM: Departure from Savar/Dhaka",
                    "11:00 AM: Arrival, check-in at eco-resort & welcome tea",
                    "01:00 PM: Traditional lunch with fresh local duck curry",
                    "03:30 PM: Madhabpur Lake nature trail & photography",
                    "06:30 PM: Seven Layer Tea tasting experience",
                    "08:30 PM: Campfire dinner at the resort"
                ]
            },
            {
                day: "Day 02",
                title: "Lawachara Rain Forest & Monipuri Village",
                activities: [
                    "07:30 AM: Breakfast at resort",
                    "08:30 AM: Jungle trekking in Lawachara National Park & Khasia Punji",
                    "01:00 PM: Lunch and Monipuri handloom shopping",
                    "04:00 PM: Return journey to Dhaka",
                    "09:30 PM: Arrival at Savar/Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Ideal and relaxing trip for families with children and senior citizens.",
            "Wear comfortable walking sneakers for the rainforest trail."
        ],

        caption: `🍵 SREEMANGAL TEA CAPITAL & LAWACHARA TOUR 🌿

🍃 Breathe the freshest air in the lush tea capital of Bangladesh with Savar Paradise Tours & Travels!

📅 Date: 05 November 2026
⏳ Duration: 2 Days / 1 Night
💰 Package: ৳2900 Only
👥 Seats Available: 18 Seats

✨ Highlights:
✔ Comfortable AC Tourist Transport
✔ Eco Tea Resort Accommodation
✔ Lawachara Rainforest Trekking & Gibbons
✔ Madhabpur Lake & Seven Layer Tea
✔ 100% Family Friendly Experience

📞 Contact & Booking:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar City Centre, Dhaka

#Sreemangal #TeaGarden #Lawachara #SavarParadise #FamilyTour #EcoTourismBD`,

        hashtags: ["#Sreemangal", "#TeaGarden", "#Lawachara", "#SavarParadise", "#FamilyTrip"]
    },

    // --------------------------------------------------------------------------
    // TOUR 6: SUNDARBANS
    // --------------------------------------------------------------------------
    {
        id: 6,
        title: "Sundarbans Mangrove Wildlife Cruise & Safari",
        titleBn: "সুন্দরবন ম্যানগ্রোভ ক্রুজ ও ওয়াইল্ডলাইফ সাফারি",
        destination: "Sundarbans",
        destinationBn: "সুন্দরবন",
        category: "Relax Tour",
        categoryBn: "রিলাক্স ট্যুর",
        date: "2026-11-20",
        dateDisplay: "20 November 2026",
        dateDisplayBn: "২০ নভেম্বর ২০২৬",
        duration: "3 Days / 2 Nights",
        durationBn: "৩ দিন / ২ রাত",
        price: 6500,
        originalPrice: 7500,
        seatsTotal: 45,
        seatsAvailable: 20,
        status: "upcoming",
        isFeatured: true,
        badge: "UNESCO Heritage",
        badgeBn: "ওয়ার্ল্ড হেরিটেজ",

        mainImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1SundarbansSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Bus (Dhaka ⇄ Khulna/Mongla) + Premium Luxury Cruiser Vessel",
        accommodation: "Comfortable Cabin on Board Luxury Cruise Vessel in the Mangroves",
        meals: "All onboard buffet meals (3 Breakfasts, 3 Lunches, 2 Dinners + Snacks & BBQ)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "Sail deep into the world's largest mangrove forest and UNESCO World Heritage site. Cruise along silent winding creeks, spot spotted deer, salt-water crocodiles, rare kingfishers, and the legendary Royal Bengal Tiger while accompanied by armed forest guards and naturalist guides.",
        
        highlights: [
            "3-Day luxury ship cruise through deep Sundarbans core zones",
            "Silent morning wooden boat canal cruise for wildlife spotting",
            "Kotka Wildlife Sanctuary, Jamtola Sea Beach & Harbaria Eco Trail",
            "Karamjal Crocodile & Deer Breeding Center tour",
            "Onboard Barbeque night with folk musical evening"
        ],

        includes: [
            "Dhaka ⇄ Mongla AC Bus",
            "3 Days / 2 Nights ship cabin accommodation",
            "All gourmet meals, tea/coffee on board",
            "Sundarbans Forest Department permission, entry tax, and armed forest guards",
            "Specialized mangrove naturalist and tour directors"
        ],

        excludes: [
            "Camera fees charged by forest department (if applicable)",
            "Personal tips"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Boarding at Mongla & Harbaria Trail",
                activities: [
                    "07:00 AM: Boarding ship at Mongla Port & breakfast",
                    "09:30 AM: Sailing deep into Sundarbans forest channels",
                    "02:00 PM: Harbaria Eco Trail walk & tiger footprint search",
                    "08:30 PM: Dinner on board anchored in tranquil river"
                ]
            },
            {
                day: "Day 02",
                title: "Kotka Wildlife & Jamtola Sea Beach",
                activities: [
                    "06:00 AM: Silent country boat canal cruise inside narrow creeks",
                    "09:00 AM: Kotka forest station walk & herds of spotted deer",
                    "02:30 PM: Trek through Jamtola beach & watchtower",
                    "08:30 PM: Grand BBQ dinner on ship deck under starry sky"
                ]
            },
            {
                day: "Day 03",
                title: "Karamjal Sanctuary & Return to Mongla",
                activities: [
                    "08:00 AM: Visit to Karamjal breeding center & wooden boardwalk trail",
                    "01:00 PM: Farewell lunch while cruising back to Mongla",
                    "05:00 PM: Disembarkation and boarding return AC bus to Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Valid NID/Passport required for Forest Department registration.",
            "Please refrain from loud noise, littering, or feeding wild animals."
        ],

        caption: `🐅 SUNDARBANS MANGROVE WILDLIFE CRUISE & SAFARI 🚢

🌿 Explore the world's largest mangrove forest and UNESCO Heritage site with Savar Paradise Tours & Travels!

📅 Date: 20 November 2026
⏳ Duration: 3 Days / 2 Nights
💰 Package: ৳6500 Only (All Inclusive!)
👥 Seats Available: 20 Seats

✨ Package Highlights:
✔ Round-Trip AC Bus + Luxury Ship Cabin Stay
✔ All Buffet Meals on Board (Fresh Fish, BBQ, Desserts)
✔ Kotka Wildlife Sanctuary, Harbaria & Karamjal
✔ Armed Forest Security & Professional Naturalist Guide
✔ Spotted Deer, Saltwater Crocs, and Pristine Mangroves

📞 Inquire & Book:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar, Dhaka

#Sundarbans #TigerSafari #MangroveForest #SavarParadise #UNESCOHeritage #WildBangladesh`,

        hashtags: ["#Sundarbans", "#TigerSafari", "#MangroveCruise", "#SavarParadise", "#ExploreBD"]
    },

    // --------------------------------------------------------------------------
    // TOUR 7: SAINT MARTIN
    // --------------------------------------------------------------------------
    {
        id: 7,
        title: "Saint Martin Coral Island Blue Ocean Tour",
        titleBn: "সেন্টমার্টিন প্রবাল দ্বীপ ও ব্লু ওশান ট্যুর",
        destination: "Saint Martin",
        destinationBn: "সেন্টমার্টিন",
        category: "Relax Tour",
        categoryBn: "রিলাক্স ট্যুর",
        date: "2026-12-10",
        dateDisplay: "10 December 2026",
        dateDisplayBn: "১০ ডিসেম্বর ২০২৬",
        duration: "3 Days / 2 Nights",
        durationBn: "৩ দিন / ২ রাত",
        price: 5800,
        originalPrice: 6800,
        seatsTotal: 30,
        seatsAvailable: 10,
        status: "upcoming",
        isFeatured: false,
        badge: "Island Special",
        badgeBn: "দ্বীপ ভ্রমণ",

        mainImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1SaintMartinSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Bus (Dhaka ⇄ Teknaf/Cox) + Sea Cruise Ship (Keari Sindbad / Bay One)",
        accommodation: "Beachfront Eco Resort in West Beach (Facing Sunset & Turquoise Waters)",
        meals: "3 Breakfasts, 3 Lunches, 2 Dinners (Fresh Coral Fish BBQ & Sweet Coconut)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "Experience the crystal turquoise waters and white corals of Bangladesh's only coral island. Cycle around the tranquil island, watch millions of stars on the beach at night, visit the untouched beauty of Chhera Dwip, and feast on fresh grilled lobster and coral fish.",
        
        highlights: [
            "Sea cruise through Naf River and Bay of Bengal with sea gulls",
            "Chhera Dwip coral reef exploration by wooden speed boat",
            "Fresh sweet coconut tasting and bicycle ride around the island perimeter",
            "Mesmerizing sunset & moonlit beach BBQ party on West Beach",
            "Comfortable beachfront resort with direct ocean wave view"
        ],

        includes: [
            "Dhaka ⇄ Teknaf/Cox AC Bus tickets",
            "Sea Cruise Ship round-trip ticket",
            "2 Nights beachfront resort stay",
            "All meals including Coral Fish BBQ dinner",
            "Chhera Dwip trawler/boat fare and local guide assistance"
        ],

        excludes: [
            "Personal water sports and scuba diving charges",
            "Personal bicycle rent"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Sea Cruise to Saint Martin Island",
                activities: [
                    "09:00 AM: Boarding cruise ship from Teknaf jetty",
                    "12:30 PM: Arrival at Saint Martin island, check-in at beachfront resort",
                    "01:30 PM: Lunch with fresh Rupchanda and Coral fish",
                    "04:30 PM: Sunset walk along the west beach corals",
                    "08:30 PM: Beach BBQ dinner and acoustic music"
                ]
            },
            {
                day: "Day 02",
                title: "Chhera Dwip Corals & Island Cycling",
                activities: [
                    "06:30 AM: Boat tour to pristine Chhera Dwip island",
                    "09:30 AM: Breakfast at resort",
                    "11:00 AM: Swimming in crystal blue sea & snorkeling",
                    "03:30 PM: Island cycling around East Beach and lighthouse",
                    "08:30 PM: Dinner and stargazing"
                ]
            },
            {
                day: "Day 03",
                title: "Morning Beach Leisure & Return Cruise",
                activities: [
                    "07:30 AM: Breakfast and dried fish shopping",
                    "02:30 PM: Boarding return cruise ship to mainland",
                    "06:30 PM: Boarding return AC bus to Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Please protect corals: do not step on or collect live coral rocks.",
            "Electricity is solar/generator backed."
        ],

        caption: `🏝️ SAINT MARTIN CORAL ISLAND BLUE OCEAN TOUR 🌊

🥥 Enjoy crystal clear blue waters, coconut groves, and fresh seafood with Savar Paradise Tours & Travels!

📅 Date: 10 December 2026
⏳ Duration: 3 Days / 2 Nights
💰 Package: ৳5800 Only
👥 Available Seats: 10 Seats

✨ Package Highlights:
✔ Dhaka ⇄ Teknaf AC Bus + Sea Cruise Ship Ticket
✔ 2 Nights Beachfront Eco Resort on West Beach
✔ Chhera Dwip Island & Coral Safari
✔ Fresh Coconut Treat & Live Coral BBQ Dinner
✔ 100% Couple & Family Friendly Environment

📞 Booking Helpline:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar City Centre, Dhaka

#SaintMartin #CoralIsland #BlueOcean #SavarParadise #BeachHoliday #TravelBangladesh`,

        hashtags: ["#SaintMartin", "#CoralIsland", "#BlueOcean", "#SavarParadise", "#BeachHoliday"]
    },

    // --------------------------------------------------------------------------
    // TOUR 8: TANGUAR HAOR
    // --------------------------------------------------------------------------
    {
        id: 8,
        title: "Tanguar Haor & Shimul Bagan Premium Houseboat Tour",
        titleBn: "টাঙ্গুয়ার হাওড় ও শিমুল বাগান প্রিমিয়াম হাউজবোট ট্যুর",
        destination: "Tanguar Haor",
        destinationBn: "টাঙ্গুয়ার হাওড়",
        category: "Day Tour",
        categoryBn: "ডে ট্যুর",
        date: "2026-09-22",
        dateDisplay: "22 September 2026",
        dateDisplayBn: "২২ সেপ্টেম্বর ২০২৬",
        duration: "2 Days / 1 Night",
        durationBn: "২ দিন / ১ রাত",
        price: 4200,
        originalPrice: 4800,
        seatsTotal: 20,
        seatsAvailable: 4,
        status: "upcoming",
        isFeatured: false,
        badge: "Houseboat Living",
        badgeBn: "হাউজবোট ভ্রমণ",

        mainImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        images: [
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80"
        ],

        driveLink: "https://drive.google.com/drive/folders/1TanguarHaorSavarParadiseDemo2026?usp=sharing",

        transportation: "AC Bus (Dhaka ⇄ Sunamganj) + Premium Attached-Bath Houseboat",
        accommodation: "2 Days on luxury Wooden Houseboat with AC/Fan & attached modern washrooms",
        meals: "2 Breakfasts, 2 Lunches, 1 Dinner (Traditional Haor Duck Roast & Fresh Haor Fish)",
        meetingPoint: "Savar Bus Stand / Gabtoli, Dhaka",

        description: "Float across the boundless emerald waters of Tanguar Haor—a Ramsar site where Meghalaya hills paint the horizon. Experience living in a wooden luxury houseboat, swim in the crystal waters of Niladri Lake (Shahid Siraj Lake), stroll through the massive Shimul Bagan, and explore the rushing streams of Jadukata River.",
        
        highlights: [
            "Full 2 days houseboat cruise living directly on the water",
            "Swimming with life jackets in the crystal blue waters of Niladri Lake",
            "Scenic boat ride along the crystal clear Jadukata River & Barek Tila",
            "Red-blooming Shimul Bagan & historical Lakhma Chora springs",
            "Delicious fresh Haor fishes (Boal, Ayr, Pabda) and duck roast curry"
        ],

        includes: [
            "Round-trip AC Bus tickets from Dhaka to Sunamganj",
            "Complete luxury houseboat stay with solar/generator and attached bathrooms",
            "All freshly prepared onboard meals, snacks, and fruits",
            "Life jackets for everyone, safety gears, and experienced boat captain"
        ],

        excludes: [
            "Bike ride fare from Tahirpur to Barek Tila (if taken individually)",
            "Personal tips"
        ],

        itinerary: [
            {
                day: "Day 01",
                title: "Houseboat Check-in & Watchtower",
                activities: [
                    "07:00 AM: Arrival in Sunamganj & transfer to Tahirpur ghat",
                    "08:30 AM: Boarding luxury houseboat, welcome drinks & breakfast",
                    "11:30 AM: Sailing across Tanguar Haor waters & swimming near watchtower",
                    "01:30 PM: Onboard lunch with fresh Haor fishes",
                    "04:30 PM: Sunset at Shahid Siraj Lake (Niladri Lake)",
                    "08:30 PM: Onboard dinner with authentic duck curry & acoustic music"
                ]
            },
            {
                day: "Day 02",
                title: "Jadukata River, Barek Tila & Shimul Bagan",
                activities: [
                    "06:30 AM: Sunrise on the water & breakfast",
                    "08:30 AM: Jadukata river cruise and Barek Tila viewpoint",
                    "11:30 AM: Walk through beautiful Shimul Bagan & Lakhma Chora",
                    "02:00 PM: Lunch on boat while sailing back to Tahirpur",
                    "07:00 PM: Return AC bus to Dhaka"
                ]
            }
        ],

        importantNotes: [
            "Life jackets are provided and mandatory during swimming in deep water.",
            "Eco-friendly request: Please do not dispose of plastic or waste into the Haor."
        ],

        caption: `⛵ TANGUAR HAOR & SHIMUL BAGAN HOUSEBOAT TOUR 🌊

🚤 Live on the serene emerald waters and admire the Meghalaya mountains with Savar Paradise Tours & Travels!

📅 Date: 22 September 2026
⏳ Duration: 2 Days / 1 Night
💰 Package: ৳4200 Only
👥 Seats Left: 4 Seats Only

✨ Package Features:
✔ AC Transport + Luxury Houseboat Living (Attached Bath)
✔ Swim in Niladri Lake & Cruise Jadukata River
✔ Magnificent Shimul Bagan & Barek Tila View
✔ Fresh Haor Fish Delicacies & Famous Duck Roast
✔ Life Jackets & Safe 24/7 Hospitality

📞 Call / WhatsApp for Quick Booking:
☎ 01855-986111 | WhatsApp: wa.me/8801855986111
🏢 Savar Paradise Tours & Travels, Savar City Centre, Dhaka

#TanguarHaor #HouseboatBD #NiladriLake #SavarParadise #Sunamganj #WaterTourism`,

        hashtags: ["#TanguarHaor", "#HouseboatBD", "#NiladriLake", "#SavarParadise", "#WaterTourism"]
    }
];

// ==============================================================================
// 6. PHOTO GALLERY DATA (Derived from tours & agency photography)
// ==============================================================================
const galleryItems = [
    {
        id: 1,
        title: "Cox's Bazar Golden Hour",
        destination: "Cox's Bazar",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        caption: "Sunset along the world's longest natural sea beach."
    },
    {
        id: 2,
        title: "Sajek Cloud Inversion",
        destination: "Sajek Valley",
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        caption: "Floating above the white clouds from Konglak Peak."
    },
    {
        id: 3,
        title: "Bandarban Mountain Horizon",
        destination: "Bandarban",
        imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        caption: "Dramatic mountain ranges viewed from Nilgiri resort."
    },
    {
        id: 4,
        title: "Ratargul Freshwater Swamp Forest",
        destination: "Sylhet",
        imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        caption: "Peaceful country boat cruising through the submerged jungle canopy."
    },
    {
        id: 5,
        title: "Sreemangal Rolling Tea Gardens",
        destination: "Sreemangal",
        imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
        caption: "Vibrant emerald green tea bushes stretching as far as the eye can see."
    },
    {
        id: 6,
        title: "Saint Martin Turquoise Waters",
        destination: "Saint Martin",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        caption: "Crystal clear ocean waves and coconut trees on the coral island."
    },
    {
        id: 7,
        title: "Tanguar Haor Emerald Waters",
        destination: "Tanguar Haor",
        imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        caption: "Houseboat floating peacefully on the vast wetland under blue skies."
    },
    {
        id: 8,
        title: "Marine Drive Coastal Route",
        destination: "Cox's Bazar",
        imageUrl: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
        caption: "Open roof drive between the ocean waves and the green hills."
    },
    {
        id: 9,
        title: "Sajek Evening Campfire",
        destination: "Sajek Valley",
        imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
        caption: "Acoustic music and BBQ party under the stars in the hills."
    }
];

// ==============================================================================
// 7. WHY CHOOSE US & CORE VALUES
// ==============================================================================
const whyChooseUsData = [
    {
        id: 1,
        title: "Trusted & Safe Service",
        titleBn: "নির্ভরযোগ্য ও নিরাপদ সেবা",
        description: "Your safety and comfort are our #1 priority. We select top-tier transport, verified hotels, and experienced tour managers.",
        icon: "shield-check"
    },
    {
        id: 2,
        title: "Meticulously Organized Tours",
        titleBn: "পরিকল্পিত ও সুশৃঙ্খল ভ্রমণ",
        description: "From hassle-free hotel check-ins to timely military escorts and delicious meals, every itinerary is executed to perfection.",
        icon: "calendar-check"
    },
    {
        id: 3,
        title: "Affordable & Honest Pricing",
        titleBn: "ন্যায্য ও স্বচ্ছ প্যাকেজ মূল্য",
        description: "Premium travel experiences at budget-friendly rates. Zero hidden costs or unexpected charges during the tour.",
        icon: "badge-percent"
    },
    {
        id: 4,
        title: "Experienced Local Guides",
        titleBn: "অভিজ্ঞ ট্যুর গাইড টিম",
        description: "Our dedicated guides know every hidden gem, photography spot, and local story to make your journey truly memorable.",
        icon: "user-check"
    },
    {
        id: 5,
        title: "24/7 Dedicated Customer Care",
        titleBn: "সার্বক্ষণিক কাস্টমার সাপোর্ট",
        description: "Direct assistance via phone, WhatsApp, and in-person at our Savar office before, during, and after your trip.",
        icon: "headset"
    }
];

// ==============================================================================
// 8. MULTI-LANGUAGE TRANSLATION STRINGS (EN / বাংলা)
// ==============================================================================
const translations = {
    en: {
        navHome: "Home",
        navTours: "Tours",
        navUpcoming: "Upcoming Tours",
        navGallery: "Gallery",
        navAbout: "About Us",
        navContact: "Contact",
        navBookNow: "Book Now",
        
        heroSubtitle: "TOURS & TRAVELS",
        heroTagline: "Discover. Explore. Experience.",
        heroDesc: "Embark on extraordinary adventures across Bangladesh. Professional tour management, transparent pricing, and unforgettable memories.",
        heroExploreBtn: "Explore Tours",
        heroContactBtn: "Contact Us",
        
        searchPlaceholder: "Search tours by name, destination, category, or budget...",
        filterAll: "All",
        filterDestination: "Destination",
        filterCategory: "Category",
        filterSort: "Sort By",
        sortNewest: "Newest Tours",
        sortPriceLow: "Price: Low to High",
        sortPriceHigh: "Price: High to Low",
        sortDate: "Date: Nearest First",
        sortPopular: "Most Popular",
        
        featuredTitle: "Featured Tour Packages",
        featuredSubtitle: "Handpicked premium travel experiences designed for your relaxation and adventure.",
        
        allToursTitle: "All Tour Packages",
        allToursSubtitle: "Browse our complete catalog of scheduled and customized holiday trips.",
        
        upcomingTitle: "Upcoming Tours & Departure Countdowns",
        upcomingSubtitle: "Reserve your seat early before packages sell out!",
        countdownDays: "Days",
        countdownHours: "Hours",
        countdownMins: "Mins",
        countdownSecs: "Secs",
        tourStarted: "Tour In Progress",
        
        viewDetails: "View Details",
        bookThisTour: "Book This Tour",
        startingFrom: "Starting From",
        durationLabel: "Duration",
        dateLabel: "Tour Date",
        seatsLeft: "Seats Left",
        
        modalOverview: "Tour Overview",
        modalHighlights: "Package Highlights",
        modalIncludes: "Package Includes",
        modalExcludes: "Package Excludes",
        modalItinerary: "Day-by-Day Itinerary",
        modalSpecs: "Tour Details & Amenities",
        modalDriveAlbum: "View Full Photo Album (Google Drive)",
        modalSocialCaption: "Social Media Promotional Caption",
        modalCopyCaption: "📋 Copy Caption",
        modalCopyCaptionHashtags: "📋 Copy Caption + Hashtags",
        modalImportantNotes: "Important Notes & Guidelines",
        modalMeetingPoint: "Meeting & Boarding Point",
        
        galleryTitle: "Tour Moments & Photo Album",
        gallerySubtitle: "Real memories captured from our happy traveler groups across Bangladesh.",
        
        aboutTitle: "About Savar Paradise",
        aboutSubtitle: "Passionate about creating safe, joyful, and authentic travel experiences.",
        
        statsTitle: "Our Journey In Numbers",
        
        contactTitle: "Get In Touch & Book",
        contactSubtitle: "Ready to plan your next escape? Reach out to our friendly travel team anytime.",
        contactOffice: "Our Savar Office",
        contactPhone: "Call Us Anytime",
        contactWhatsApp: "WhatsApp Support",
        contactEmail: "Email Inquiries",
        
        formName: "Your Full Name",
        formPhone: "Your Phone / WhatsApp Number",
        formTour: "Select Tour of Interest",
        formPersons: "Number of Travelers",
        formMessage: "Additional Questions / Special Requests",
        formSubmit: "Send Booking Inquiry",
        
        noToursFound: "No tours found matching your search. Try adjusting your filters or search keywords!",
        resetFilters: "Reset All Filters",
        
        toastCopied: "✓ Promotional caption copied to clipboard!",
        toastFormSuccess: "✓ Thank you! Your booking inquiry has been received. Our team will contact you shortly.",
        toastLinkCopied: "✓ Link copied to clipboard!",
        
        footerRights: "All Rights Reserved."
    },

    bn: {
        navHome: "হোম",
        navTours: "ট্যুর সমূহ",
        navUpcoming: "আসন্ন ট্যুর",
        navGallery: "গ্যালারি",
        navAbout: "আমাদের সম্পর্কে",
        navContact: "যোগাযোগ",
        navBookNow: "বুকিং করুন",
        
        heroSubtitle: "ট্যুরস অ্যান্ড ট্রাভেলস",
        heroTagline: "আবিষ্কার করুন। ঘুরে দেখুন। অভিজ্ঞতা নিন।",
        heroDesc: "বাংলাদেশের আনাচে-কানাচে অসাধারণ ভ্রমণের অভিজ্ঞতা নিন সাভার প্যারাডাইসের সাথে। নিরাপদ ব্যবস্থাপনা, সাশ্রয়ী বাজেট ও চিরস্মরণীয় স্মৃতি।",
        heroExploreBtn: "ট্যুরসমূহ দেখুন",
        heroContactBtn: "যোগাযোগ করুন",
        
        searchPlaceholder: "ট্যুরের নাম, গন্তব্য, ক্যাটাগরি বা বাজেট দিয়ে খুঁজুন...",
        filterAll: "সকল",
        filterDestination: "গন্তব্য",
        filterCategory: "ক্যাটাগরি",
        filterSort: "সাজান",
        sortNewest: "নতুন ট্যুর",
        sortPriceLow: "মূল্য: কম থেকে বেশি",
        sortPriceHigh: "মূল্য: বেশি থেকে কম",
        sortDate: "তারিখ: নিকটবর্তী",
        sortPopular: "জনপ্রিয় ট্যুর",
        
        featuredTitle: "জনপ্রিয় ট্যুর প্যাকেজসমূহ",
        featuredSubtitle: "আপনার অবকাশ ও অ্যাডভেঞ্চারের জন্য বিশেষভাবে সাজানো প্রিমিয়াম ট্যুর প্যাকেজ।",
        
        allToursTitle: "সকল ট্যুর প্যাকেজ",
        allToursSubtitle: "আমাদের সকল নির্ধারিত ও কাস্টমাইজড ভ্রমণ প্যাকেজ থেকে বেছে নিন।",
        
        upcomingTitle: "আসন্ন ট্যুর ও কাউন্টডাউন",
        upcomingSubtitle: "সিট শেষ হওয়ার আগেই আপনার বুকিং কনফার্ম করুন!",
        countdownDays: "দিন",
        countdownHours: "ঘণ্টা",
        countdownMins: "মিনিট",
        countdownSecs: "সেকেন্ড",
        tourStarted: "ট্যুর চলমান",
        
        viewDetails: "বিস্তারিত দেখুন",
        bookThisTour: "ট্যুর বুক করুন",
        startingFrom: "প্যাকেজ মূল্য",
        durationLabel: "সময়কাল",
        dateLabel: "ট্যুর তারিখ",
        seatsLeft: "সিট বাকি",
        
        modalOverview: "ট্যুর বিবরণ",
        modalHighlights: "প্যাকেজ হাইলাইটস",
        modalIncludes: "প্যাকেজে যা যা থাকছে",
        modalExcludes: "প্যাকেজে যা থাকছে না",
        modalItinerary: "দিনভিত্তিক ভ্রমণ পরিকল্পনা",
        modalSpecs: "ট্যুর সুযোগ-সুবিধা",
        modalDriveAlbum: "গুগল ড্রাইভ ফুল ফটো অ্যালবাম দেখুন",
        modalSocialCaption: "সোশ্যাল মিডিয়া প্রচারমূলক ক্যাপশন",
        modalCopyCaption: "📋 সম্পূর্ণ ক্যাপশন কপি করুন",
        modalCopyCaptionHashtags: "📋 ক্যাপশন + হ্যাশট্যাগ কপি করুন",
        modalImportantNotes: "জরুরি নির্দেশনাবলী ও শর্তাবলী",
        modalMeetingPoint: "যাত্রা শুরুর স্থান ও সময়",
        
        galleryTitle: "ভ্রমণের চমৎকার মুহূর্তসমূহ",
        gallerySubtitle: "আমাদের সাথে ঘুরে আসা বিভিন্ন ট্যুরের স্মরণীয় ছবির সংগ্রহশালা।",
        
        aboutTitle: "সাভার প্যারাডাইস পরিচিতি",
        aboutSubtitle: "নিরাপদ, আনন্দময় ও সুশৃঙ্খল ভ্রমণের প্রতিশ্রুতি নিয়ে আমরা কাজ করছি।",
        
        statsTitle: "পরিসংখ্যানে আমাদের সাফল্য",
        
        contactTitle: "যোগাযোগ ও বুকিং",
        contactSubtitle: "যেকোনো ট্যুর বুকিং বা তথ্যের জন্য নির্দ্বিধায় আমাদের সাথে যোগাযোগ করুন।",
        contactOffice: "সাভার অফিস ঠিকানা",
        contactPhone: "সরাসরি কল করুন",
        contactWhatsApp: "হোয়াটসঅ্যাপ সাপোর্ট",
        contactEmail: "ইমেইল যোগাযোগ",
        
        formName: "আপনার পূর্ণ নাম",
        formPhone: "মোবাইল / হোয়াটসঅ্যাপ নম্বর",
        formTour: "আগ্রহী ট্যুর নির্বাচন করুন",
        formPersons: "যাত্রী সংখ্যা",
        formMessage: "আপনার কোনো প্রশ্ন বা বিশেষ অনুরোধ",
        formSubmit: "বুকিং ইনকোয়ারি পাঠান",
        
        noToursFound: "দুঃখিত! আপনার খোঁজের সাথে কোনো ট্যুর মিলছে না। ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।",
        resetFilters: "সব ফিল্টার রিসেট করুন",
        
        toastCopied: "✓ সোশ্যাল মিডিয়া ক্যাপশন ক্লিপবোর্ডে কপি হয়েছে!",
        toastFormSuccess: "✓ ধন্যবাদ! আপনার তথ্য পেয়েছি। আমাদের টিম দ্রুত আপনার সাথে যোগাযোগ করবে।",
        toastLinkCopied: "✓ লিঙ্ক কপি হয়েছে!",
        
        footerRights: "সর্বস্বত্ব সংরক্ষিত।"
    }
};

// Explicit global exposure for browser & modular environments
if (typeof window !== 'undefined') {
    window.agencyInfo = agencyInfo;
    window.agencyStats = agencyStats;
    window.tourCategories = tourCategories;
    window.tourDestinations = tourDestinations;
    window.whyChooseUsData = whyChooseUsData;
    window.tours = tours;
    window.galleryItems = galleryItems;
    window.translations = translations;
}
if (typeof global !== 'undefined') {
    global.agencyInfo = agencyInfo;
    global.agencyStats = agencyStats;
    global.tourCategories = tourCategories;
    global.tourDestinations = tourDestinations;
    global.whyChooseUsData = whyChooseUsData;
    global.tours = tours;
    global.galleryItems = galleryItems;
    global.translations = translations;
}

