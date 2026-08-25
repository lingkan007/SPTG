# Savar Paradise Tours & Travels — Admin Panel & CMS Documentation

Welcome to the **Savar Paradise Tours & Travels Content Management System (CMS)**.

---

## 1. Quick Access & Credentials

* **Admin Portal URL**: `http://localhost:3000/admin/login.html` (or click "Agency Admin Portal" in the public website footer)
* **Demo Username**: `admin` or `admin@savarparadise.com`
* **Demo Password**: `admin123`
* **Auto-Fill**: Click the **"Click here to auto-fill credentials"** button on the login screen.

---

## 2. Key Features

### 🌴 1. Multi-Section Tour Package Builder
* **Section A — Basic Information**: Title (EN / বাংলা), Destination, Category, Status (Published, Draft, Archived), Featured Package checkbox, Badge text.
* **Section B — Date & Logistics**: Departure date (powers live countdown clocks on upcoming tours), Duration (EN / বাংলা), and Meeting & Boarding counter point.
* **Section C — Pricing & Seat Capacity**: Package price (৳ BDT), Original price with auto-calculated discount percentage badge (`20% OFF`), total seat capacity, available seats left, and real-time visual seat occupancy bar.
* **Section D — Logistics & Amenities**: Transport type, hotel/resort stay details, meals included.
* **Section E — Description & Highlights**: Rich overview description and dynamic highlight items (`[+ Add Highlight]`, `[× Remove]`).
* **Section F — Inclusions & Exclusions**: Dynamic Package Includes (✔) and Excludes (✘) checklist builders.
* **Section G — Interactive Itinerary Builder**: Multi-day itinerary cards (`[+ Add Another Day]`, Day title, add/remove scheduled activities).
* **Section H — Tour Images & Google Drive**: Image URL manager with visual thumbnails, "Make Main Cover" action, and dedicated **Google Drive Photo Album** URL field.
* **Section I — Social Media Caption Studio**: Promotional caption editor with emojis, date formatting, and **"⚡ Generate Caption Template"** helper.
* **Section J — Important Notes**: Rules, NID requirements, and cancellation guidelines.

### 🖼️ 2. Gallery Management Hub
* Add new travel photos with destination tags and descriptions.
* Filter photos by destination.
* Delete photos with instant UI updates.

### 📢 3. Social Media Marketing Studio
* Select any tour from the catalog.
* Quick emoji inserter toolbar (`🌴`, `🌊`, `🏔️`, `✈️`, `📅`, `💰`, `📞`, `✨`, `✔`, `🇧🇩`).
* Side-by-side **Live Mobile Post Preview**.
* **1-Click Copy**: "📋 Copy Body" or "Copy Body + Hashtags" with toast notifications.

### ⚙️ 4. Agency Settings & Homepage Customization
* Update Agency Name, Subtitle, Hotline Phone, WhatsApp Number, Email, Physical Office Address, and Social Links.
* Customize Homepage Hero Banner badge, headline, subtitle, tagline, description, and CTA buttons.
* Manage live statistic metrics (Tours organized, Happy travelers, Destinations, Years experience, Rating).

### 💾 5. Data Backup & Restore
* **Export JSON Backup**: Download a timestamped `savar-paradise-backup-YYYY-MM-DD.json` archive.
* **Import Backup Archive**: Upload and validate any saved JSON backup file.
* **Restore Default Sample Data**: Safely reset to original 8 Bangladesh tour packages (`Cox's Bazar`, `Sajek`, `Bandarban`, `Sylhet`, `Sreemangal`, `Sundarbans`, `Saint Martin`, `Tanguar Haor`).

---

## 3. Architecture & Backend Integration Guide

The system uses a **Centralized Storage Layer** (`js/storage.js`).

### Storage API Methods Available:
```javascript
// Tours CRUD
window.sptgStorage.getTours();
window.sptgStorage.getPublishedTours();
window.sptgStorage.getTourById(id);
window.sptgStorage.saveTour(tourObject);
window.sptgStorage.deleteTour(id);
window.sptgStorage.duplicateTour(id);

// Agency Settings
window.sptgStorage.getAgencyInfo();
window.sptgStorage.saveAgencyInfo(infoObject);

// Statistics
window.sptgStorage.getStats();
window.sptgStorage.saveStats(statsArray);

// Homepage Settings
window.sptgStorage.getHomepageSettings();
window.sptgStorage.saveHomepageSettings(homeObject);

// Photo Gallery
window.sptgStorage.getGallery();
window.sptgStorage.saveGalleryItem(photoObject);
window.sptgStorage.deleteGalleryItem(id);

// Booking Inquiries
window.sptgStorage.getMessages();
window.sptgStorage.addMessage(messageObject);
window.sptgStorage.deleteMessage(id);

// Backup Engine
window.sptgStorage.exportBackup();
window.sptgStorage.importBackup(jsonString);
window.sptgStorage.resetDemoData();
```

### Production Backend Migration (Node.js / PHP / Firebase / Supabase):
In `js/storage.js`, replace `localStorage.getItem` / `localStorage.setItem` calls with `fetch('/api/tours')` or Firebase / Supabase SDK methods. Since the public site (`js/app.js`) and admin panels (`admin/js/*.js`) only call `sptgStorage.*`, no changes to UI code will be needed!

---

## 4. Security Notice

> [!WARNING]
> This demo admin panel is constructed for client demonstration and local usage. For production deployment on a public web server:
> 1. Move authentication validation to server-side code (e.g. Node.js, Express, PHP, Python).
> 2. Use HTTPS encryption.
> 3. Store passwords with secure hashing (e.g., `bcrypt` or `argon2`).
> 4. Protect admin routes using HTTP-only cookies or JWT tokens.
