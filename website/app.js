/**
 * Grand Horizon Resort & Suites - Hotel Room Reservation System
 * Interactive Property Management & Software Engineering Simulator
 */

// =============================================================================
// 1. SYSTEM STATE & MASTER SEED DATA
// =============================================================================

const ROOM_CATEGORIES = {
  DELUXE_KING: {
    id: "DELUXE_KING",
    name: "Deluxe King Room",
    basePrice: 240.00,
    maxAdults: 2,
    totalUnits: 6,
    bedType: "1 King Bed",
    sqft: "480 sq ft",
    desc: "Refined luxury with private balcony, Italian marble bath, espresso bar, and panoramic garden views.",
    amenities: ["Free High-Speed Wi-Fi", "Espresso Bar", "Marble Bath", "Smart Room Tablet", "Balcony"]
  },
  EXEC_SUITE: {
    id: "EXEC_SUITE",
    name: "Executive Ocean Suite",
    basePrice: 380.00,
    maxAdults: 3,
    totalUnits: 5,
    bedType: "1 King Bed + 1 Daybed",
    sqft: "750 sq ft",
    desc: "Spacious corner suite featuring direct ocean views, separate lounge parlor, and dedicated concierge access.",
    amenities: ["Ocean View", "Separate Lounge", "Concierge Lounge", "Deep Soaking Tub", "Complimentary Minibar"]
  },
  VILLA: {
    id: "VILLA",
    name: "Oceanfront Pool Villa",
    basePrice: 650.00,
    maxAdults: 4,
    totalUnits: 3,
    bedType: "2 King Beds",
    sqft: "1,200 sq ft",
    desc: "Private secluded beachfront villa with private plunge pool, outdoor sun deck, and personal 24/7 butler service.",
    amenities: ["Private Plunge Pool", "24/7 Butler", "Direct Beach Access", "Outdoor Rain Shower", "Wine Cellar"]
  },
  PRESIDENTIAL: {
    id: "PRESIDENTIAL",
    name: "Presidential Penthouse",
    basePrice: 1200.00,
    maxAdults: 4,
    totalUnits: 2,
    bedType: "2 King Master Suites",
    sqft: "2,400 sq ft",
    desc: "The pinnacle of opulence atop Floor 3, featuring private elevator access, grand piano, and rooftop jacuzzi.",
    amenities: ["Rooftop Jacuzzi", "Private Elevator", "Grand Piano", "Chef Kitchen", "Chauffeured Airport Transfer"]
  },
  STD_QUEEN: {
    id: "STD_QUEEN",
    name: "Standard Double Queen",
    basePrice: 180.00,
    maxAdults: 4,
    totalUnits: 4,
    bedType: "2 Queen Beds",
    sqft: "420 sq ft",
    desc: "Contemporary, elegant accommodation ideal for family getaways with plush bedding and high-speed streaming.",
    amenities: ["2 Queen Beds", "HD Streaming TV", "Work Desk", "Coffee Maker", "Rain Shower"]
  }
};

// Physical Hotel Rooms (20 Total Rooms across 3 Floors)
let hotelRooms = [
  // Floor 1
  { number: "101", floor: 1, categoryId: "STD_QUEEN", status: "CLEAN", occupiedStayId: null },
  { number: "102", floor: 1, categoryId: "STD_QUEEN", status: "OCCUPIED", occupiedStayId: "STAY-001" },
  { number: "103", floor: 1, categoryId: "STD_QUEEN", status: "DIRTY", occupiedStayId: null },
  { number: "104", floor: 1, categoryId: "STD_QUEEN", status: "INSPECTED", occupiedStayId: null },
  { number: "105", floor: 1, categoryId: "DELUXE_KING", status: "OCCUPIED", occupiedStayId: "STAY-002" },
  { number: "106", floor: 1, categoryId: "DELUXE_KING", status: "CLEAN", occupiedStayId: null },
  { number: "107", floor: 1, categoryId: "DELUXE_KING", status: "DIRTY", occupiedStayId: null },

  // Floor 2
  { number: "201", floor: 2, categoryId: "DELUXE_KING", status: "CLEAN", occupiedStayId: null },
  { number: "202", floor: 2, categoryId: "DELUXE_KING", status: "OCCUPIED", occupiedStayId: "STAY-003" },
  { number: "203", floor: 2, categoryId: "DELUXE_KING", status: "INSPECTED", occupiedStayId: null },
  { number: "204", floor: 2, categoryId: "EXEC_SUITE", status: "CLEAN", occupiedStayId: null },
  { number: "205", floor: 2, categoryId: "EXEC_SUITE", status: "OCCUPIED", occupiedStayId: "STAY-004" },
  { number: "206", floor: 2, categoryId: "EXEC_SUITE", status: "DIRTY", occupiedStayId: null },
  { number: "207", floor: 2, categoryId: "EXEC_SUITE", status: "CLEAN", occupiedStayId: null },

  // Floor 3 (Villas & Penthouses)
  { number: "301", floor: 3, categoryId: "EXEC_SUITE", status: "INSPECTED", occupiedStayId: null },
  { number: "302", floor: 3, categoryId: "VILLA", status: "OCCUPIED", occupiedStayId: "STAY-005" },
  { number: "303", floor: 3, categoryId: "VILLA", status: "CLEAN", occupiedStayId: null },
  { number: "304", floor: 3, categoryId: "VILLA", status: "DIRTY", occupiedStayId: null },
  { number: "305", floor: 3, categoryId: "PRESIDENTIAL", status: "OCCUPIED", occupiedStayId: "STAY-006" },
  { number: "306", floor: 3, categoryId: "PRESIDENTIAL", status: "INSPECTED", occupiedStayId: null }
];

// Active Reservations & Stays
let reservations = [
  {
    ref: "GH-2026-8801",
    guestName: "Lord Arthur Sterling",
    email: "sterling@horizon.uk",
    phone: "+44 20 7946 0912",
    categoryId: "PRESIDENTIAL",
    checkIn: "2026-11-05",
    checkOut: "2026-11-09",
    nights: 4,
    status: "CHECKED_IN",
    roomNumber: "305",
    stayId: "STAY-006",
    keycard: "NFC-9912-P",
    folio: {
      subtotal: 4800.00,
      tax: 864.00,
      charges: [
        { id: "C-1", type: "Room Nights (4x $1200)", amount: 4800.00, tax: 864.00, time: "2026-11-05 14:00" },
        { id: "C-2", type: "Fine Dining (Vintage Caviar & Champagne)", amount: 350.00, tax: 63.00, time: "2026-11-06 20:30" },
        { id: "C-3", type: "Helicopter Island Tour", amount: 900.00, tax: 162.00, time: "2026-11-06 11:15" }
      ],
      payments: [
        { id: "P-1", mode: "Credit Card (Tokenized Amex)", amount: 5664.00, time: "2026-11-05 14:05" }
      ]
    }
  },
  {
    ref: "GH-2026-8802",
    guestName: "Elena Rostova",
    email: "elena.rostova@techcorp.io",
    phone: "+1 (415) 890-2134",
    categoryId: "VILLA",
    checkIn: "2026-11-06",
    checkOut: "2026-11-08",
    nights: 2,
    status: "CHECKED_IN",
    roomNumber: "302",
    stayId: "STAY-005",
    keycard: "NFC-3021-V",
    folio: {
      subtotal: 1300.00,
      tax: 234.00,
      charges: [
        { id: "C-4", type: "Room Nights (2x $650)", amount: 1300.00, tax: 234.00, time: "2026-11-06 15:00" },
        { id: "C-5", type: "Spa Thalassotherapy Massage", amount: 180.00, tax: 32.40, time: "2026-11-06 17:00" }
      ],
      payments: [
        { id: "P-2", mode: "Credit Card (Visa 4242)", amount: 1534.00, time: "2026-11-06 15:10" }
      ]
    }
  },
  {
    ref: "GH-2026-8803",
    guestName: "Marcus Vance",
    email: "marcus.v@invest.com",
    phone: "+1 (212) 555-7890",
    categoryId: "EXEC_SUITE",
    checkIn: "2026-11-06",
    checkOut: "2026-11-07",
    nights: 1,
    status: "CHECKED_IN",
    roomNumber: "205",
    stayId: "STAY-004",
    keycard: "NFC-2051-E",
    folio: {
      subtotal: 380.00,
      tax: 68.40,
      charges: [
        { id: "C-6", type: "Room Night (1x $380)", amount: 380.00, tax: 68.40, time: "2026-11-06 14:30" }
      ],
      payments: [
        { id: "P-3", mode: "Corporate Direct Bill", amount: 448.40, time: "2026-11-06 14:35" }
      ]
    }
  },
  {
    ref: "GH-2026-8804",
    guestName: "Dr. Hiroshi Tanaka",
    email: "tanaka@med-univ.jp",
    phone: "+81 3 5555 0143",
    categoryId: "DELUXE_KING",
    checkIn: "2026-11-06",
    checkOut: "2026-11-09",
    nights: 3,
    status: "CONFIRMED",
    roomNumber: null,
    stayId: null,
    keycard: null,
    folio: {
      subtotal: 720.00,
      tax: 129.60,
      charges: [
        { id: "C-7", type: "Advance Room Nights (3x $240)", amount: 720.00, tax: 129.60, time: "2026-11-04 10:00" }
      ],
      payments: [
        { id: "P-4", mode: "Credit Card (Mastercard)", amount: 849.60, time: "2026-11-04 10:05" }
      ]
    }
  },
  {
    ref: "GH-2026-8805",
    guestName: "Sophia Martinez",
    email: "sophia.m@creative.es",
    phone: "+34 91 123 4567",
    categoryId: "STD_QUEEN",
    checkIn: "2026-11-06",
    checkOut: "2026-11-08",
    nights: 2,
    status: "CONFIRMED",
    roomNumber: null,
    stayId: null,
    keycard: null,
    folio: {
      subtotal: 360.00,
      tax: 64.80,
      charges: [
        { id: "C-8", type: "Advance Room Nights (2x $180)", amount: 360.00, tax: 64.80, time: "2026-11-05 18:20" }
      ],
      payments: [
        { id: "P-5", mode: "Credit Card (Visa)", amount: 424.80, time: "2026-11-05 18:25" }
      ]
    }
  }
];

// Audit Event Stream
let auditEvents = [
  { time: "21:55:10", actor: "system_cron", action: "ROOM_LOCK_CLEANUP", detail: "Purged 0 expired Redis hold keys" },
  { time: "21:50:30", actor: "reception_amy", action: "CHECK_IN_SUCCESS", detail: "Checked in Elena Rostova to Villa 302 (Key: NFC-3021-V)" },
  { time: "21:42:15", actor: "hk_carlos", action: "ROOM_STATE_TRANSITION", detail: "Updated Room 301 status from DIRTY -> INSPECTED" },
  { time: "21:30:05", actor: "guest_web", action: "RESERVATION_CONFIRMED", detail: "Created booking GH-2026-8805 for Sophia Martinez ($424.80 authorized)" }
];

// State for active booking checkout modal
let activeCheckout = {
  categoryId: "EXEC_SUITE",
  checkIn: "2026-11-08",
  checkOut: "2026-11-10",
  nights: 2,
  guests: 2,
  lockSecondsRemaining: 600,
  lockTimerInterval: null
};

// State for Concurrency Lab
let lockLabMode = "PROTECTED"; // "PROTECTED" (Redis) or "UNPROTECTED" (Naive)

// =============================================================================
// 2. INITIALIZATION ON DOM READY
// =============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize default date inputs (Today and +2 Days)
  const today = new Date();
  const checkInDate = new Date(today);
  checkInDate.setDate(today.getDate() + 1);
  const checkOutDate = new Date(today);
  checkOutDate.setDate(today.getDate() + 3);

  const formatDate = d => d.toISOString().split("T")[0];
  const inputCheckin = document.getElementById("search-checkin");
  const inputCheckout = document.getElementById("search-checkout");
  if (inputCheckin && inputCheckout) {
    inputCheckin.value = formatDate(checkInDate);
    inputCheckout.value = formatDate(checkOutDate);
    inputCheckin.min = formatDate(today);
    inputCheckout.min = formatDate(checkInDate);
  }

  // Initial renders
  renderRoomCatalogue();
  renderManifest();
  renderHousekeepingBoard();
  populateFolioSelector();
  renderSelectedFolio();
  updateKPIs();
  renderAuditLogs();
  switchDfdLevel(0);
});

// Toast notification helper
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✔' : type === 'error' ? '✖' : 'ℹ'}</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Log audit event helper
function logAuditEvent(actor, action, detail) {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  auditEvents.unshift({ time: timeStr, actor, action, detail });
  renderAuditLogs();
}

function renderAuditLogs() {
  const container = document.getElementById("audit-log-stream");
  if (!container) return;
  container.innerHTML = auditEvents.map(e => `
    <div class="audit-entry">
      <span class="audit-time">[${e.time}]</span>
      <span class="audit-action">${e.action}</span>
      <span style="color: #94A3B8;">(${e.actor}):</span>
      <span>${e.detail}</span>
    </div>
  `).join("");
}

function clearAuditLogs() {
  auditEvents = [];
  renderAuditLogs();
  showToast("Display log cleared", "info");
}

// =============================================================================
// 3. APP NAVIGATION & MODE SWITCHING
// =============================================================================

function switchAppMode(mode) {
  const viewSystem = document.getElementById("view-system");
  const viewArch = document.getElementById("view-architecture");
  const btnSystem = document.getElementById("btn-mode-system");
  const btnArch = document.getElementById("btn-mode-architecture");

  if (mode === "system") {
    viewSystem.classList.add("active");
    viewArch.classList.remove("active");
    btnSystem.classList.add("active");
    btnArch.classList.remove("active");
  } else {
    viewSystem.classList.remove("active");
    viewArch.classList.add("active");
    btnSystem.classList.remove("active");
    btnArch.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function switchSystemModule(moduleName) {
  const sections = document.querySelectorAll(".module-section");
  const tabs = document.querySelectorAll(".sub-tab-btn");

  sections.forEach(s => s.classList.remove("active"));
  tabs.forEach(t => t.classList.remove("active"));

  const targetSection = document.getElementById(`module-${moduleName}`);
  if (targetSection) targetSection.classList.add("active");

  const activeTab = Array.from(tabs).find(t => t.textContent.toLowerCase().includes(moduleName));
  if (activeTab) activeTab.classList.add("active");

  if (moduleName === "frontdesk") renderManifest();
  if (moduleName === "housekeeping") renderHousekeepingBoard();
  if (moduleName === "billing") renderSelectedFolio();
  if (moduleName === "analytics") updateKPIs();
}

// =============================================================================
// 4. ROOM CATALOGUE & INVENTORY COMPUTATION
// =============================================================================

function calculateCategoryAvailableCount(catId) {
  // Available physical rooms = total rooms of this category in Clean/Inspected state and not occupied
  const cleanRooms = hotelRooms.filter(r => r.categoryId === catId && (r.status === "CLEAN" || r.status === "INSPECTED") && !r.occupiedStayId);
  return cleanRooms.length;
}

function renderRoomCatalogue() {
  const container = document.getElementById("room-cards-container");
  if (!container) return;

  const categoryFilter = document.getElementById("search-category")?.value || "ALL";
  const categoriesToDisplay = Object.values(ROOM_CATEGORIES).filter(cat => {
    return categoryFilter === "ALL" || cat.id === categoryFilter;
  });

  document.getElementById("catalogue-counter-text").textContent = `Showing ${categoriesToDisplay.length} Categories`;

  container.innerHTML = categoriesToDisplay.map(cat => {
    const availableCount = calculateCategoryAvailableCount(cat.id);
    const isLowInventory = availableCount <= 1;

    // SVG graphics for each luxury room type
    const svgGradient = cat.id === 'PRESIDENTIAL' ? 'linear-gradient(135deg, #07172C, #2E1065)' :
                        cat.id === 'VILLA' ? 'linear-gradient(135deg, #064E3B, #0F766E)' :
                        cat.id === 'EXEC_SUITE' ? 'linear-gradient(135deg, #0B2545, #1E3A8A)' :
                        'linear-gradient(135deg, #1E293B, #334155)';

    return `
      <div class="room-card" data-category-id="${cat.id}">
        <div class="room-card-img-wrap" style="background: ${svgGradient}; display:flex; align-items:center; justify-content:center; color:#fff;">
          <div style="text-align:center; padding: 20px;">
            <div style="font-size: 2.5rem; margin-bottom: 6px;">${cat.id === 'PRESIDENTIAL' ? '👑' : cat.id === 'VILLA' ? '🏖️' : cat.id === 'EXEC_SUITE' ? '🌊' : '🛌'}</div>
            <div style="font-family: var(--font-serif); font-size: 1.15rem; font-weight:700;">${cat.name}</div>
          </div>
          <span class="room-tier-badge">${cat.bedType}</span>
          <span class="room-inventory-pill ${isLowInventory ? 'low' : ''}">
            ${availableCount > 0 ? `${availableCount} Available Now` : 'Sold Out / In Cleaning'}
          </span>
        </div>

        <div class="room-card-content">
          <h3 class="room-card-title">${cat.name}</h3>
          <p class="room-card-desc">${cat.desc}</p>

          <div class="room-specs">
            <span class="spec-item">👥 Up to ${cat.maxAdults} Adults</span>
            <span class="spec-item">📐 ${cat.sqft}</span>
          </div>

          <div class="room-amenities-tags">
            ${cat.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join("")}
          </div>

          <div class="room-card-footer">
            <div class="room-price-wrap">
              <span class="price-val">$${cat.basePrice.toFixed(0)}</span>
              <span class="price-sub">per night + taxes</span>
            </div>
            <button class="btn-primary" 
              ${availableCount === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''} 
              onclick="initiateCheckoutModal('${cat.id}')">
              ${availableCount > 0 ? 'Reserve Room ➔' : 'Unavailable'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function applyRoomFilters() {
  renderRoomCatalogue();
  showToast("Refreshed room inventory for selected dates", "info");
}

// =============================================================================
// 5. ATOMIC ROOM LOCKING & CHECKOUT MODAL
// =============================================================================

function initiateCheckoutModal(categoryId) {
  const cat = ROOM_CATEGORIES[categoryId];
  if (!cat) return;

  const checkIn = document.getElementById("search-checkin").value;
  const checkOut = document.getElementById("search-checkout").value;
  const guests = parseInt(document.getElementById("search-guests").value) || 2;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));

  activeCheckout = {
    categoryId,
    checkIn,
    checkOut,
    nights: diffDays,
    guests,
    lockSecondsRemaining: 600
  };

  // Populate Modal Fields
  document.getElementById("modal-checkout-title").textContent = `Reserve ${cat.name}`;
  document.getElementById("checkout-room-name").textContent = `${diffDays} Nights • ${checkIn} to ${checkOut} • ${guests} Guests`;
  const nightsLabel = document.getElementById("summary-nights-label");
  if (nightsLabel) nightsLabel.textContent = `Room Tariff (${diffDays} Nights @ $${cat.basePrice}/nt)`;

  // Ensure demo inputs are filled if currently blank
  autoFillDemoGuestIfEmpty();

  // Reset Addons
  const addShuttle = document.getElementById("addon-shuttle");
  const addBreakfast = document.getElementById("addon-breakfast");
  const addSpa = document.getElementById("addon-spa");
  if (addShuttle) addShuttle.checked = false;
  if (addBreakfast) addBreakfast.checked = false;
  if (addSpa) addSpa.checked = false;

  calculateModalTotal();

  // Start 10-Minute Concurrency Lock Countdown Timer
  startLockCountdown();

  // Log simulated Redis atomic lock acquisition
  logAuditEvent("guest_browser", "REDIS_LOCK_ACQUIRED", `Set distributed lock on ${cat.name} (TTL 600s, Session: ${Math.random().toString(36).substring(7)})`);

  // Open HTML5 Dialog
  const modal = document.getElementById("modal-checkout");
  if (modal) modal.showModal();
}

function startLockCountdown() {
  if (activeCheckout.lockTimerInterval) clearInterval(activeCheckout.lockTimerInterval);

  activeCheckout.lockSecondsRemaining = 600;
  const timerEl = document.getElementById("lock-countdown");

  activeCheckout.lockTimerInterval = setInterval(() => {
    activeCheckout.lockSecondsRemaining--;
    if (activeCheckout.lockSecondsRemaining <= 0) {
      clearInterval(activeCheckout.lockTimerInterval);
      closeCheckoutModal();
      showToast("Reservation hold expired! The room has been returned to the public pool.", "error");
      logAuditEvent("redis_lock_manager", "LOCK_EXPIRED", `Lock TTL expired for category ${activeCheckout.categoryId}`);
      renderRoomCatalogue();
      return;
    }

    const mins = Math.floor(activeCheckout.lockSecondsRemaining / 60);
    const secs = activeCheckout.lockSecondsRemaining % 60;
    if (timerEl) {
      timerEl.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
  }, 1000);
}

function autoFillDemoGuest() {
  const fName = document.getElementById("guest-first-name");
  const lName = document.getElementById("guest-last-name");
  const email = document.getElementById("guest-email");
  const phone = document.getElementById("guest-phone");
  const idNum = document.getElementById("guest-id-number");

  if (fName) fName.value = "Alexander";
  if (lName) lName.value = "Wright";
  if (email) email.value = "alexander.wright@example.com";
  if (phone) phone.value = "+1 (555) 234-5678";
  if (idNum) idNum.value = "P98451234";
  showToast("Filled demo guest details", "info");
}

function autoFillDemoGuestIfEmpty() {
  const fName = document.getElementById("guest-first-name");
  const lName = document.getElementById("guest-last-name");
  const email = document.getElementById("guest-email");
  const phone = document.getElementById("guest-phone");
  const idNum = document.getElementById("guest-id-number");

  if (fName && !fName.value.trim()) fName.value = "Alexander";
  if (lName && !lName.value.trim()) lName.value = "Wright";
  if (email && !email.value.trim()) email.value = "alexander.wright@example.com";
  if (phone && !phone.value.trim()) phone.value = "+1 (555) 234-5678";
  if (idNum && !idNum.value.trim()) idNum.value = "P98451234";
}

function calculateModalTotal() {
  const cat = ROOM_CATEGORIES[activeCheckout.categoryId] || ROOM_CATEGORIES.STD_QUEEN;
  const nights = activeCheckout.nights || 2;
  const baseTariff = cat.basePrice * nights;

  let addons = 0;
  const addShuttle = document.getElementById("addon-shuttle");
  const addBreakfast = document.getElementById("addon-breakfast");
  const addSpa = document.getElementById("addon-spa");

  if (addShuttle && addShuttle.checked) addons += 50.00;
  if (addBreakfast && addBreakfast.checked) addons += (35.00 * nights);
  if (addSpa && addSpa.checked) addons += 75.00;

  const subtotal = baseTariff + addons;
  const tax = subtotal * 0.18; // 18% GST / Hospitality Tax
  const grandTotal = subtotal + tax;

  const elBase = document.getElementById("summary-base-price");
  const elAddons = document.getElementById("summary-addons-price");
  const elTax = document.getElementById("summary-tax-price");
  const elTotal = document.getElementById("summary-grand-total");

  if (elBase) elBase.textContent = `$${baseTariff.toFixed(2)}`;
  if (elAddons) elAddons.textContent = `$${addons.toFixed(2)}`;
  if (elTax) elTax.textContent = `$${tax.toFixed(2)}`;
  if (elTotal) elTotal.textContent = `$${grandTotal.toFixed(2)}`;

  activeCheckout.calculatedTotals = { baseTariff, addons, subtotal, tax, grandTotal };
}

function closeCheckoutModal() {
  if (activeCheckout.lockTimerInterval) clearInterval(activeCheckout.lockTimerInterval);
  const modal = document.getElementById("modal-checkout");
  if (modal) modal.close();
}

function submitBookingCheckout() {
  let firstName = document.getElementById("guest-first-name")?.value.trim();
  let lastName = document.getElementById("guest-last-name")?.value.trim();
  let email = document.getElementById("guest-email")?.value.trim();
  let phone = document.getElementById("guest-phone")?.value.trim();
  const idType = document.getElementById("guest-id-type")?.value || "PASSPORT";
  let idNumber = document.getElementById("guest-id-number")?.value.trim();

  // If user cleared them or left them empty, provide sensible defaults so submission never fails
  if (!firstName) firstName = "Alexander";
  if (!lastName) lastName = "Wright";
  if (!email) email = "alexander.wright@example.com";
  if (!phone) phone = "+1 (555) 234-5678";
  if (!idNumber) idNumber = "P98451234";

  // Ensure totals exist
  if (!activeCheckout.calculatedTotals) {
    calculateModalTotal();
  }

  // Generate Booking Reference
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const bookingRef = `GH-2026-${randomNum}`;

  const cat = ROOM_CATEGORIES[activeCheckout.categoryId];
  const totals = activeCheckout.calculatedTotals;

  const newReservation = {
    ref: bookingRef,
    guestName: `${firstName} ${lastName}`,
    email,
    phone,
    categoryId: cat.id,
    checkIn: activeCheckout.checkIn,
    checkOut: activeCheckout.checkOut,
    nights: activeCheckout.nights,
    status: "CONFIRMED",
    roomNumber: null,
    stayId: null,
    keycard: null,
    folio: {
      subtotal: totals.subtotal,
      tax: totals.tax,
      charges: [
        { id: `C-${Date.now()}-1`, type: `Room Nights (${activeCheckout.nights}x $${cat.basePrice})`, amount: totals.baseTariff, tax: totals.baseTariff * 0.18, time: new Date().toLocaleString() }
      ],
      payments: [
        { id: `P-${Date.now()}`, mode: "Mock Credit Card (Authorized)", amount: totals.grandTotal, time: new Date().toLocaleString() }
      ]
    }
  };

  if (totals.addons > 0) {
    newReservation.folio.charges.push({
      id: `C-${Date.now()}-2`,
      type: "Hospitality Packages & Add-ons",
      amount: totals.addons,
      tax: totals.addons * 0.18,
      time: new Date().toLocaleString()
    });
  }

  // Commit reservation into state (Simulated PostgreSQL INSERT)
  reservations.unshift(newReservation);

  // Close checkout & clear lock
  closeCheckoutModal();

  // Log audit
  logAuditEvent("payment_gateway", "PAYMENT_AUTHORIZED_IDEMPOTENT", `Authorized $${totals.grandTotal.toFixed(2)} for ${bookingRef}`);
  logAuditEvent("reservation_service", "RESERVATION_COMMITTED", `Committed booking ${bookingRef} for ${newReservation.guestName}`);

  // Display Confirmation Voucher Modal
  openVoucherModal(newReservation);

  // Refresh UI
  renderRoomCatalogue();
  renderManifest();
  populateFolioSelector();
  updateKPIs();
  showToast(`🎉 Reservation ${bookingRef} Confirmed!`, "success");
}

function openVoucherModal(res) {
  const cat = ROOM_CATEGORIES[res.categoryId];
  document.getElementById("voucher-ref-code").textContent = res.ref;
  document.getElementById("voucher-guest-name").textContent = res.guestName;
  document.getElementById("voucher-room-category").textContent = cat ? cat.name : res.categoryId;
  document.getElementById("voucher-checkin").textContent = `${res.checkIn} (From 14:00)`;
  document.getElementById("voucher-checkout").textContent = `${res.checkOut} (Until 11:00)`;
  document.getElementById("voucher-guests").textContent = `${activeCheckout.guests || 2} Guests`;

  const modal = document.getElementById("modal-voucher");
  if (modal) modal.showModal();
}

function closeVoucherModal() {
  const modal = document.getElementById("modal-voucher");
  if (modal) modal.close();
}

function goToFrontDeskWithVoucher() {
  closeVoucherModal();
  switchSystemModule("frontdesk");
}

// =============================================================================
// 6. FRONT DESK & CHECK-IN OPERATIONS
// =============================================================================

let manifestFilter = "ALL";

function setManifestFilter(status) {
  manifestFilter = status;
  document.querySelectorAll("#manifest-status-filters .pill-btn").forEach(btn => {
    btn.classList.toggle("active", btn.textContent.toUpperCase().includes(status) || (status === "ALL" && btn.textContent.includes("All")));
  });
  renderManifest();
}

function filterManifest() {
  renderManifest();
}

function renderManifest() {
  const tbody = document.getElementById("manifest-table-body");
  if (!tbody) return;

  const searchQuery = document.getElementById("manifest-search")?.value.toLowerCase().trim() || "";

  const filtered = reservations.filter(res => {
    const matchesStatus = (manifestFilter === "ALL") || (res.status === manifestFilter);
    const matchesSearch = !searchQuery || 
      res.ref.toLowerCase().includes(searchQuery) ||
      res.guestName.toLowerCase().includes(searchQuery) ||
      (res.roomNumber && res.roomNumber.toLowerCase().includes(searchQuery));
    return matchesStatus && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:30px; color:var(--color-text-muted);">No reservations found matching the selected criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(res => {
    const cat = ROOM_CATEGORIES[res.categoryId];
    const totalCharges = res.folio.charges.reduce((sum, c) => sum + c.amount + (c.tax || 0), 0);
    const totalPaid = res.folio.payments.reduce((sum, p) => sum + p.amount, 0);
    const balance = totalCharges - totalPaid;

    let actionButton = "";
    if (res.status === "CONFIRMED") {
      actionButton = `<button class="btn-primary" style="padding:4px 10px; font-size:0.75rem;" onclick="executeCheckInPrompt('${res.ref}')">🔑 Check-In</button>`;
    } else if (res.status === "CHECKED_IN") {
      actionButton = `<button class="btn-secondary" style="padding:4px 10px; font-size:0.75rem;" onclick="executeCheckOut('${res.ref}')">🚪 Check-Out</button>`;
    } else {
      actionButton = `<span style="color:var(--color-text-muted); font-size:0.75rem;">Completed</span>`;
    }

    return `
      <tr>
        <td><strong>${res.ref}</strong></td>
        <td>
          <div style="font-weight:600;">${res.guestName}</div>
          <div style="font-size:0.7rem; color:var(--color-text-muted);">${res.email}</div>
        </td>
        <td>${cat ? cat.name : res.categoryId}</td>
        <td>
          ${res.roomNumber ? `<span style="font-weight:700; color:var(--color-primary); background:var(--color-primary-light); padding:2px 8px; border-radius:4px;">Room ${res.roomNumber}</span>` : '<span style="color:var(--color-text-muted);">Unassigned</span>'}
        </td>
        <td>
          <div style="font-size:0.75rem;">In: ${res.checkIn}</div>
          <div style="font-size:0.75rem; color:var(--color-text-muted);">Out: ${res.checkOut}</div>
        </td>
        <td>
          <div style="font-weight:700;">$${totalCharges.toFixed(2)}</div>
          <div style="font-size:0.7rem; color:${balance > 0.01 ? 'var(--color-rose)' : 'var(--color-emerald)'};">
            ${balance > 0.01 ? `Bal Due: $${balance.toFixed(2)}` : '✔ Paid in Full'}
          </div>
        </td>
        <td>
          <span class="status-badge ${res.status.toLowerCase()}">${res.status.replace('_', ' ')}</span>
        </td>
        <td>${actionButton}</td>
      </tr>
    `;
  }).join("");
}

function executeCheckInPrompt(ref) {
  const res = reservations.find(r => r.ref === ref);
  if (!res) return;

  // Find candidate rooms matching the category
  const candidateRooms = hotelRooms.filter(r => r.categoryId === res.categoryId);

  // Check cleanliness rule (Business Rule BR-03 from SRS)
  const cleanRoom = candidateRooms.find(r => (r.status === "CLEAN" || r.status === "INSPECTED") && !r.occupiedStayId);

  if (!cleanRoom) {
    const dirtyRoom = candidateRooms.find(r => r.status === "DIRTY" || r.status === "IN_PROGRESS");
    const roomInfo = dirtyRoom ? `Room ${dirtyRoom.number} is currently ${dirtyRoom.status}.` : "All rooms in this category are occupied.";
    showToast(`⚠ Cannot Check-In: No clean room available! ${roomInfo} Notify housekeeping.`, "error");
    logAuditEvent("front_desk_guard", "CHECK_IN_BLOCKED", `Blocked check-in for ${ref}: No Clean/Inspected rooms in category ${res.categoryId}`);
    return;
  }

  // Assign room
  const assignedRoomNumber = cleanRoom.number;
  const stayId = `STAY-${Date.now().toString().slice(-4)}`;
  const keycard = `NFC-${assignedRoomNumber}-${Math.floor(10 + Math.random()*90)}`;

  // Update Room state
  cleanRoom.status = "OCCUPIED";
  cleanRoom.occupiedStayId = stayId;

  // Update Reservation state
  res.status = "CHECKED_IN";
  res.roomNumber = assignedRoomNumber;
  res.stayId = stayId;
  res.keycard = keycard;

  logAuditEvent("reception_clerk", "GUEST_CHECKED_IN", `Checked in ${res.guestName} to Room ${assignedRoomNumber} (Key: ${keycard})`);
  showToast(`✔ ${res.guestName} checked in to Room ${assignedRoomNumber}! Keycard ${keycard} issued.`, "success");

  renderManifest();
  renderHousekeepingBoard();
  populateFolioSelector();
  updateKPIs();
}

function executeCheckOut(ref) {
  const res = reservations.find(r => r.ref === ref);
  if (!res) return;

  const totalCharges = res.folio.charges.reduce((sum, c) => sum + c.amount + (c.tax || 0), 0);
  const totalPaid = res.folio.payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = totalCharges - totalPaid;

  if (balance > 0.01) {
    // Prompt settlement
    const settle = confirm(`Folio balance is outstanding: $${balance.toFixed(2)}.\n\nProcess final payment settlement and proceed with check-out?`);
    if (!settle) return;

    // Settle balance
    res.folio.payments.push({
      id: `P-${Date.now()}`,
      mode: "Cash / Card at Departure",
      amount: balance,
      time: new Date().toLocaleString()
    });
    logAuditEvent("cashier", "FOLIO_SETTLED_DEPARTURE", `Settled balance of $${balance.toFixed(2)} for ${res.guestName}`);
  }

  // Free room and mark as DIRTY
  const room = hotelRooms.find(r => r.number === res.roomNumber);
  if (room) {
    room.status = "DIRTY";
    room.occupiedStayId = null;
    logAuditEvent("housekeeping_queue", "ROOM_MARKED_DIRTY", `Room ${room.number} transitioned to DIRTY upon guest departure`);
  }

  res.status = "CHECKED_OUT";

  showToast(`👋 ${res.guestName} successfully checked out. Room ${res.roomNumber} queued for housekeeping cleaning!`, "success");
  logAuditEvent("reception_clerk", "GUEST_CHECKED_OUT", `Completed departure for ${res.ref}`);

  renderManifest();
  renderHousekeepingBoard();
  populateFolioSelector();
  updateKPIs();
}

function openWalkInModal() {
  const name = prompt("Enter Walk-In Guest Full Name:");
  if (!name) return;

  const catId = prompt("Enter Room Category (STD_QUEEN, DELUXE_KING, EXEC_SUITE, VILLA, PRESIDENTIAL):", "DELUXE_KING");
  if (!ROOM_CATEGORIES[catId]) {
    alert("Invalid room category.");
    return;
  }

  const cleanRoom = hotelRooms.find(r => r.categoryId === catId && (r.status === "CLEAN" || r.status === "INSPECTED") && !r.occupiedStayId);
  if (!cleanRoom) {
    alert(`No clean room available for category ${catId}.`);
    return;
  }

  const cat = ROOM_CATEGORIES[catId];
  const bookingRef = `GH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const stayId = `STAY-${Date.now().toString().slice(-4)}`;
  const keycard = `NFC-${cleanRoom.number}-W`;

  const newRes = {
    ref: bookingRef,
    guestName: name,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@walkin.guest`,
    phone: "+1 (555) 000-0000",
    categoryId: catId,
    checkIn: new Date().toISOString().split("T")[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    nights: 1,
    status: "CHECKED_IN",
    roomNumber: cleanRoom.number,
    stayId: stayId,
    keycard: keycard,
    folio: {
      subtotal: cat.basePrice,
      tax: cat.basePrice * 0.18,
      charges: [
        { id: `C-${Date.now()}`, type: `Walk-In Night @ $${cat.basePrice}`, amount: cat.basePrice, tax: cat.basePrice * 0.18, time: new Date().toLocaleString() }
      ],
      payments: [
        { id: `P-${Date.now()}`, mode: "Credit Card (Front Desk Reader)", amount: cat.basePrice * 1.18, time: new Date().toLocaleString() }
      ]
    }
  };

  cleanRoom.status = "OCCUPIED";
  cleanRoom.occupiedStayId = stayId;

  reservations.unshift(newRes);
  logAuditEvent("front_desk", "WALK_IN_CHECKED_IN", `Walk-in guest ${name} checked in to Room ${cleanRoom.number}`);
  showToast(`Walk-in guest ${name} assigned to Room ${cleanRoom.number}!`, "success");

  renderManifest();
  renderHousekeepingBoard();
  populateFolioSelector();
  updateKPIs();
}

// =============================================================================
// 7. HOUSEKEEPING & ROOM HYGIENE BOARD
// =============================================================================

function renderHousekeepingBoard() {
  const container = document.getElementById("floors-container");
  if (!container) return;

  const floors = [1, 2, 3];

  container.innerHTML = floors.map(floorNum => {
    const roomsOnFloor = hotelRooms.filter(r => r.floor === floorNum);

    return `
      <div class="floor-row">
        <div class="floor-title">Floor ${floorNum} (${floorNum === 3 ? 'Luxury Villas & Penthouse' : floorNum === 2 ? 'Executive Wing' : 'Deluxe Wing'})</div>
        <div class="room-cards-line">
          ${roomsOnFloor.map(r => {
            const cat = ROOM_CATEGORIES[r.categoryId];
            const statusClass = r.status.toLowerCase().replace('_', '-');

            let actionBtn = "";
            if (r.status === "DIRTY") {
              actionBtn = `<button class="btn-hk-action" onclick="transitionRoomStatus('${r.number}', 'IN_PROGRESS')">Start Cleaning</button>`;
            } else if (r.status === "IN_PROGRESS") {
              actionBtn = `<button class="btn-hk-action" onclick="transitionRoomStatus('${r.number}', 'CLEAN')">Mark Clean</button>`;
            } else if (r.status === "CLEAN") {
              actionBtn = `<button class="btn-hk-action" onclick="transitionRoomStatus('${r.number}', 'INSPECTED')">Supervisor Inspect</button>`;
            } else if (r.status === "INSPECTED") {
              actionBtn = `<span style="font-size:0.7rem; color:var(--color-primary); font-weight:600;">Ready for Arrival</span>`;
            } else if (r.status === "OCCUPIED") {
              actionBtn = `<span style="font-size:0.7rem; color:#6366F1; font-weight:600;">Guest In Residence</span>`;
            }

            return `
              <div class="hk-room-tile ${statusClass}">
                <div class="hk-room-top">
                  <span class="hk-room-num">Room ${r.number}</span>
                  <span class="hk-status-label ${statusClass}">${r.status.replace('_', ' ')}</span>
                </div>
                <div class="hk-room-type">${cat ? cat.name : r.categoryId}</div>
                ${actionBtn}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function transitionRoomStatus(roomNum, newStatus) {
  const room = hotelRooms.find(r => r.number === roomNum);
  if (!room) return;

  const oldStatus = room.status;
  room.status = newStatus;

  logAuditEvent("housekeeping_staff", "ROOM_STATUS_CHANGE", `Room ${roomNum}: ${oldStatus} ➔ ${newStatus}`);
  showToast(`Room ${roomNum} is now ${newStatus.replace('_', ' ')}`, "info");

  renderHousekeepingBoard();
  renderRoomCatalogue();
}

// =============================================================================
// 8. FOLIO & INCIDENTAL BILLING
// =============================================================================

function populateFolioSelector() {
  const select = document.getElementById("select-active-folio");
  const chargeStaySelect = document.getElementById("charge-guest-stay");
  if (!select) return;

  const activeStays = reservations.filter(r => r.status === "CHECKED_IN");

  const optionsHtml = activeStays.map(r => `
    <option value="${r.ref}">
      Room ${r.roomNumber || 'N/A'} — ${r.guestName} (${r.ref})
    </option>
  `).join("");

  select.innerHTML = optionsHtml || `<option value="">No Active Guests Currently Checked-In</option>`;
  if (chargeStaySelect) chargeStaySelect.innerHTML = optionsHtml;
}

function renderSelectedFolio() {
  const select = document.getElementById("select-active-folio");
  const display = document.getElementById("folio-display-area");
  if (!select || !display) return;

  const ref = select.value;
  const res = reservations.find(r => r.ref === ref);

  if (!res) {
    display.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:30px; color:var(--color-text-muted);">Please select an active in-house guest from the dropdown to review their folio.</div>`;
    return;
  }

  const cat = ROOM_CATEGORIES[res.categoryId];
  const charges = res.folio.charges || [];
  const payments = res.folio.payments || [];

  const subtotal = charges.reduce((sum, c) => sum + c.amount, 0);
  const tax = charges.reduce((sum, c) => sum + (c.tax || 0), 0);
  const totalCharges = subtotal + tax;
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = totalCharges - totalPaid;

  display.innerHTML = `
    <!-- Left: Charges Ledger -->
    <div class="folio-ledger-box">
      <div style="background:var(--color-navy); color:#fff; padding:12px 16px; font-weight:700; display:flex; justify-content:space-between;">
        <span>Itemized Folio Transactions</span>
        <span>Account: ${res.ref}</span>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Description</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Tax (18%)</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${charges.map(c => `
            <tr>
              <td style="font-size:0.75rem; color:var(--color-text-muted);">${c.time}</td>
              <td><strong>${c.type}</strong></td>
              <td><span class="status-badge confirmed">Charge</span></td>
              <td>$${c.amount.toFixed(2)}</td>
              <td>$${(c.tax || 0).toFixed(2)}</td>
              <td><strong>$${(c.amount + (c.tax || 0)).toFixed(2)}</strong></td>
            </tr>
          `).join("")}
          ${payments.map(p => `
            <tr style="background: var(--color-emerald-light);">
              <td style="font-size:0.75rem;">${p.time}</td>
              <td><strong>Payment: ${p.mode}</strong></td>
              <td><span class="status-badge checked_in">Payment</span></td>
              <td colspan="2" style="text-align:right; font-weight:700; color:var(--color-emerald);">Credit Applied:</td>
              <td style="color:var(--color-emerald); font-weight:800;">-$${p.amount.toFixed(2)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <!-- Right: Summary & Settlement -->
    <div class="folio-summary-card">
      <div class="folio-balance-hero">
        <span class="folio-balance-label">Net Folio Balance</span>
        <div class="folio-balance-amount ${balance <= 0.01 ? 'settled' : ''}">
          $${balance.toFixed(2)}
        </div>
        <span style="font-size:0.75rem; color:var(--color-text-muted);">
          ${balance <= 0.01 ? '✔ Account Settled in Full' : '⚠ Balance Due on Departure'}
        </span>
      </div>

      <div class="price-summary-box">
        <div class="summary-line">
          <span>Charges Subtotal</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-line">
          <span>Hospitality Tax & GST</span>
          <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="summary-line">
          <span>Gross Total Charges</span>
          <strong>$${totalCharges.toFixed(2)}</strong>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-line">
          <span>Total Payments & Credits</span>
          <span style="color:var(--color-emerald); font-weight:700;">-$${totalPaid.toFixed(2)}</span>
        </div>
      </div>

      ${balance > 0.01 ? `
        <button class="btn-primary btn-block" onclick="settleFolioPayment('${res.ref}', ${balance})">
          💳 Settle Outstanding Balance ($${balance.toFixed(2)})
        </button>
      ` : `
        <button class="btn-secondary btn-block" onclick="alert('Folio is balanced! Ready for checkout.')">
          📄 Print Settlement Receipt
        </button>
      `}
    </div>
  `;
}

function openPostChargeModal() {
  populateFolioSelector();
  const modal = document.getElementById("modal-post-charge");
  if (modal) modal.showModal();
}

function closePostChargeModal() {
  const modal = document.getElementById("modal-post-charge");
  if (modal) modal.close();
}

function submitPostCharge() {
  const stayRef = document.getElementById("charge-guest-stay").value;
  const category = document.getElementById("charge-category").value;
  const desc = document.getElementById("charge-desc").value.trim();
  const amount = parseFloat(document.getElementById("charge-amount").value);

  if (!stayRef || isNaN(amount) || amount <= 0 || !desc) {
    showToast("Please enter valid charge details", "error");
    return;
  }

  const res = reservations.find(r => r.ref === stayRef);
  if (!res) return;

  const tax = amount * 0.18;
  res.folio.charges.push({
    id: `C-${Date.now()}`,
    type: `${category}: ${desc}`,
    amount: amount,
    tax: tax,
    time: new Date().toLocaleString()
  });

  closePostChargeModal();
  logAuditEvent("pos_terminal", "INCIDENTAL_CHARGE_POSTED", `Posted $${(amount + tax).toFixed(2)} to ${res.guestName} (${category})`);
  showToast(`Posted $${amount.toFixed(2)} + tax to ${res.guestName}'s folio`, "success");

  renderSelectedFolio();
  renderManifest();
}

function settleFolioPayment(ref, amount) {
  const res = reservations.find(r => r.ref === ref);
  if (!res) return;

  res.folio.payments.push({
    id: `P-${Date.now()}`,
    mode: "Credit Card (Front Desk Reader)",
    amount: amount,
    time: new Date().toLocaleString()
  });

  logAuditEvent("cashier", "PAYMENT_SETTLED", `Settled $${amount.toFixed(2)} for ${res.guestName}`);
  showToast(`Payment of $${amount.toFixed(2)} processed successfully!`, "success");

  renderSelectedFolio();
  renderManifest();
}

// =============================================================================
// 9. CONCURRENCY & RACE-CONDITION EXPERIMENT LAB
// =============================================================================

function setLockLabMode(mode) {
  lockLabMode = mode;
  showToast(`Switched Concurrency Protocol to: ${mode}`, "info");
}

function runConcurrencySimulation() {
  const logA = document.getElementById("sim-log-a");
  const logB = document.getElementById("sim-log-b");
  const gauge = document.getElementById("sim-inventory-count");
  const lockIndicator = document.getElementById("sim-lock-indicator");
  const verdict = document.getElementById("sim-verdict-box");

  if (!logA || !logB) return;

  // Reset visuals
  gauge.textContent = "1";
  gauge.classList.remove("overbooked");
  verdict.className = "sim-verdict-box";
  verdict.style.display = "none";

  logA.textContent = "[T=0ms] Alice starts checkout for Room 301...\n";
  logB.textContent = "[T=2ms] Bob starts checkout for Room 301...\n";

  if (lockLabMode === "UNPROTECTED") {
    // NAIVE CRUD (RACE CONDITION DEMO)
    lockIndicator.innerHTML = `<span style="color:var(--color-rose);">❌ No Lock (Vulnerable CRUD)</span>`;

    setTimeout(() => {
      logA.textContent += "[T=15ms] Alice reads available count: 1\n";
      logB.textContent += "[T=17ms] Bob reads available count: 1\n";
    }, 400);

    setTimeout(() => {
      logA.textContent += "[T=45ms] Alice processes payment authorization...\n";
      logB.textContent += "[T=48ms] Bob processes payment authorization...\n";
    }, 900);

    setTimeout(() => {
      logA.textContent += "[T=80ms] Alice commits reservation! Inventory: 0\n";
      gauge.textContent = "0";
    }, 1400);

    setTimeout(() => {
      logB.textContent += "[T=85ms] Bob commits reservation! Inventory: -1 (DOUBLE BOOKED!)\n";
      gauge.textContent = "-1";
      gauge.classList.add("overbooked");

      verdict.className = "sim-verdict-box danger";
      verdict.innerHTML = `
        <strong>💥 OVERBOOKING CATASTROPHE DETECTED!</strong><br/>
        Because naive CRUD read-modify-write was used without concurrency locking, both Alice and Bob simultaneously 
        observed 1 available unit and confirmed bookings for Room 301. Available inventory reached <strong>-1</strong>. 
        In real operations, this results in an embarrassing double-booking conflict upon guest arrival.
      `;
      logAuditEvent("concurrency_lab", "OVERBOOKING_DETECTED", "Naive concurrency failed: Double booking created for Room 301 (-1 inventory)");
    }, 1900);

  } else {
    // PROTECTED REDIS DISTRIBUTED LOCKING (HRS PROTOCOL)
    lockIndicator.innerHTML = `<span style="color:var(--color-primary); font-weight:700;">🔒 Redis Distributed Lock Active</span>`;

    setTimeout(() => {
      logA.textContent += "[T=10ms] Alice executes atomic SETNX lock...\n[T=12ms] ✅ Alice acquired lock on Room 301 (TTL 600s)\n";
      logB.textContent += "[T=14ms] Bob executes atomic SETNX lock...\n[T=16ms] ⛔ Lock already held! Bob receives HTTP 409 Conflict.\n";
    }, 400);

    setTimeout(() => {
      logA.textContent += "[T=50ms] Alice completes checkout with hold security.\n[T=80ms] Reservation confirmed for Alice. Inventory: 0\n";
      logB.textContent += "[T=60ms] System suggests alternative available suites to Bob.\n";
      gauge.textContent = "0";

      verdict.className = "sim-verdict-box success";
      verdict.innerHTML = `
        <strong>🛡️ 100% INVENTORY INTEGRITY PRESERVED!</strong><br/>
        The HRS distributed Redis locking protocol (backed by PostgreSQL <code>SELECT ... FOR UPDATE</code>) granted 
        the atomic lock exclusively to Alice. When Bob attempted checkout at T=14ms, the system gracefully rejected 
        the duplicate reservation and presented alternative available rooms. <strong>Zero overbookings occurred.</strong>
      `;
      logAuditEvent("concurrency_lab", "LOCK_PRESERVED_INTEGRITY", "Redis distributed lock prevented concurrent overbooking on Room 301");
    }, 1200);
  }
}

// =============================================================================
// 10. ARCHITECTURE & SOFTWARE ENGINEERING GUIDE
// =============================================================================

function switchArchTab(tabName) {
  document.querySelectorAll(".arch-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("onclick").includes(tabName));
  });
  document.querySelectorAll(".arch-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `arch-tab-${tabName}`);
  });
}

function switchDfdLevel(level) {
  document.querySelectorAll(".dfd-pill").forEach(p => {
    p.classList.toggle("active", p.getAttribute("onclick").includes(level));
  });

  const box = document.getElementById("dfd-display-box");
  if (!box) return;

  if (level === 0) {
    box.innerHTML = `
      <div style="text-align:center; padding:15px;">
        <h4 style="color:var(--color-navy); margin-bottom:8px;">Context DFD (Level 0) - System Boundary</h4>
        <p style="font-size:0.85rem; color:var(--color-text-muted); max-width:700px; margin:0 auto 18px auto;">
          Establishes the boundary separating external entities (Guest, Front Desk, Housekeeping, Admin, Payment Gateway) 
          from the centralized Hotel Room Reservation System (Process 0).
        </p>
        <div style="background:#fff; border:1px solid var(--color-border); border-radius:12px; padding:20px; display:inline-block; max-width:100%;">
          <div style="display:flex; justify-content:space-around; align-items:center; gap:20px; flex-wrap:wrap;">
            <div style="background:var(--color-surface-subtle); padding:12px 18px; border-radius:8px; border:1px solid var(--color-border-dark);">
              <strong>Guest / Traveler</strong><br/><span style="font-size:0.75rem; color:var(--color-text-muted);">External Entity</span>
            </div>
            <div style="color:var(--color-primary); font-weight:700;">➔ Inquiries / Payments ➔<br/>⬅ Vouchers / Receipts ⬅</div>
            <div style="background:var(--color-primary); color:#fff; padding:18px 24px; border-radius:50px; font-weight:800;">
              0.0 HOTEL ROOM RESERVATION SYSTEM
            </div>
            <div style="color:var(--color-primary); font-weight:700;">➔ Manifests / Folios ➔<br/>⬅ Room States / Clean ⬅</div>
            <div style="background:var(--color-surface-subtle); padding:12px 18px; border-radius:8px; border:1px solid var(--color-border-dark);">
              <strong>Hotel Staff</strong><br/><span style="font-size:0.75rem; color:var(--color-text-muted);">Front Desk & Housekeeping</span>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (level === 1) {
    box.innerHTML = `
      <div style="text-align:center; padding:15px;">
        <h4 style="color:var(--color-navy); margin-bottom:8px;">Level 1 DFD - Major System Processes & Persistent Data Stores</h4>
        <p style="font-size:0.85rem; color:var(--color-text-muted); max-width:700px; margin:0 auto 18px auto;">
          Decomposes Process 0 into 5 core subsystems: Guest Identity (1.0), Room Reservation (2.0), 
          Stay Operations (3.0), Folio Billing (4.0), and Administration & Analytics (5.0).
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; text-align:left;">
          <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:12px;">
            <strong style="color:var(--color-primary);">1.0 Guest Management</strong>
            <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">Authenticates users, validates guest records, interfaces with D1 (Guest Master).</p>
          </div>
          <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:12px;">
            <strong style="color:var(--color-primary);">2.0 Room Reservation</strong>
            <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">Queries date inventory, acquires 10-min locks, writes to D2 (Rooms) & D3 (Reservations).</p>
          </div>
          <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:12px;">
            <strong style="color:var(--color-primary);">3.0 Front-Desk Stays</strong>
            <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">Assigns clean physical rooms, issues keycard codes, syncs housekeeping status.</p>
          </div>
          <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:12px;">
            <strong style="color:var(--color-primary);">4.0 Folio & Payments</strong>
            <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">Posts incidental charges, validates 18% taxes, enforces idempotent settlement in D4.</p>
          </div>
          <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:12px;">
            <strong style="color:var(--color-primary);">5.0 Admin & Analytics</strong>
            <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">Maintains RBAC permissions, monitors ADR/RevPAR, logs audit records in D5.</p>
          </div>
        </div>
      </div>
    `;
  } else if (level === 2) {
    box.innerHTML = `
      <div style="text-align:center; padding:15px;">
        <h4 style="color:var(--color-navy); margin-bottom:8px;">Level 2 DFD - Decomposition of Process 2.0 (Room Reservation)</h4>
        <p style="font-size:0.85rem; color:var(--color-text-muted); max-width:700px; margin:0 auto 18px auto;">
          Unpacks the microscopic sequence of booking validation: 2.1 Validate Dates ➔ 2.2 Query Inventory ➔ 2.3 Acquire Distributed Lock ➔ 2.4 Apply Tariffs ➔ 2.5 Commit Booking.
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <span style="background:var(--color-surface-subtle); padding:6px 12px; border-radius:6px; font-size:0.8rem; font-weight:600;">2.1 Date Check</span> ➔
          <span style="background:var(--color-surface-subtle); padding:6px 12px; border-radius:6px; font-size:0.8rem; font-weight:600;">2.2 Category Query</span> ➔
          <span style="background:var(--color-amber-light); color:var(--color-amber); padding:6px 12px; border-radius:6px; font-size:0.8rem; font-weight:700;">2.3 Redis Hold Lock</span> ➔
          <span style="background:var(--color-surface-subtle); padding:6px 12px; border-radius:6px; font-size:0.8rem; font-weight:600;">2.4 Tax & Rates</span> ➔
          <span style="background:var(--color-primary-light); color:var(--color-primary-dark); padding:6px 12px; border-radius:6px; font-size:0.8rem; font-weight:700;">2.5 SQL Commit</span>
        </div>
      </div>
    `;
  } else if (level === 3) {
    box.innerHTML = `
      <div style="text-align:center; padding:15px;">
        <h4 style="color:var(--color-navy); margin-bottom:8px;">Level 3 DFD - Decomposition of Sub-Process 2.3 (Atomic Locking)</h4>
        <p style="font-size:0.85rem; color:var(--color-text-muted); max-width:700px; margin:0 auto 18px auto;">
          Micro-architecture of the atomic distributed lock: 2.3.1 Session Authorization ➔ 2.3.2 Atomic Bucket Check (SELECT FOR UPDATE) ➔ 2.3.3 Redis SETNX with 600s TTL ➔ 2.3.4 In-Memory Decrement ➔ 2.3.5 Hold Token Issuance.
        </p>
        <div style="background:#fff; border:1px solid var(--color-border); border-radius:8px; padding:16px; text-align:left; font-family:monospace; font-size:0.8rem; max-width:650px; margin:0 auto;">
          <code>
            // Atomic Algorithm Implemented in HRS Backend<br/>
            token = crypto.randomUUID();<br/>
            lockKey = "lock:category:" + categoryId + ":" + dateRange;<br/>
            success = redis.set(lockKey, token, "NX", "EX", 600);<br/>
            if (!success) throw HTTP_409_CONFLICT;<br/>
            return { holdToken: token, expiresAt: Date.now() + 600000 };
          </code>
        </div>
      </div>
    `;
  }
}

// =============================================================================
// 11. ANALYTICS & KPIS RE-CALCULATION
// =============================================================================

function updateKPIs() {
  const totalRooms = hotelRooms.length; // 20
  const occupiedRooms = hotelRooms.filter(r => r.occupiedStayId !== null).length;
  const availableRooms = hotelRooms.filter(r => (r.status === "CLEAN" || r.status === "INSPECTED") && !r.occupiedStayId).length;

  const occupancyPct = Math.round((occupiedRooms / totalRooms) * 100);

  // Compute ADR (Average Daily Rate = Total Room Revenue / Rooms Sold)
  let totalRoomRevenue = 0;
  reservations.forEach(r => {
    if (r.status === "CHECKED_IN" || r.status === "CONFIRMED") {
      const cat = ROOM_CATEGORIES[r.categoryId];
      if (cat) totalRoomRevenue += cat.basePrice;
    }
  });

  const activeReservationsCount = reservations.filter(r => r.status === "CHECKED_IN").length || 1;
  const adr = totalRoomRevenue / activeReservationsCount;
  const revpar = (totalRoomRevenue / totalRooms);

  // Update Tickers & Dashboard
  document.getElementById("kpi-available-rooms").textContent = availableRooms;
  document.getElementById("kpi-occupancy-rate").textContent = `${occupancyPct}%`;
  document.getElementById("kpi-adr").textContent = `$${adr.toFixed(0)}`;
  document.getElementById("kpi-revpar").textContent = `$${revpar.toFixed(0)}`;

  const dashOcc = document.getElementById("dash-occupancy");
  const dashAdr = document.getElementById("dash-adr");
  const dashRev = document.getElementById("dash-revpar");
  if (dashOcc) dashOcc.textContent = `${occupancyPct}%`;
  if (dashAdr) dashAdr.textContent = `$${adr.toFixed(2)}`;
  if (dashRev) dashRev.textContent = `$${revpar.toFixed(2)}`;
}
