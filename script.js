const locations = {
  CBD: { name: "Nairobi CBD", lat: -1.2864, lon: 36.8172 },
  Westlands: { name: "Westlands", lat: -1.2676, lon: 36.8108 },
  Kilimani: { name: "Kilimani", lat: -1.2921, lon: 36.7871 },
  Kasarani: { name: "Kasarani", lat: -1.2218, lon: 36.8976 },
  JKIA: { name: "JKIA", lat: -1.3192, lon: 36.9278 },
  Thika: { name: "Thika", lat: -1.0396, lon: 37.0900 }
};

const rides = [
  { rider: "Peter Kamau", initials: "PK", rating: "4.9", from: "Nairobi CBD", to: "Westlands", date: "Today, 10:42 AM", fare: 358, status: "Completed", avatar: "avatar-green" },
  { rider: "Joseph Mutua", initials: "JM", rating: "4.8", from: "Kilimani", to: "Nairobi CBD", date: "Yesterday, 5:18 PM", fare: 319, status: "Completed", avatar: "avatar-amber" },
  { rider: "Grace Otieno", initials: "GO", rating: "5.0", from: "Westlands", to: "Kilimani", date: "Dec 09, 8:05 AM", fare: 397, status: "Completed", avatar: "avatar-blue" }
];

const pickup = document.querySelector("#pickup");
const dropoff = document.querySelector("#dropoff");
const rideType = document.querySelector("#ride-type");
const fareLabel = document.querySelector("#fare-label");
const distanceLabel = document.querySelector("#distance-label");
const toast = document.querySelector("#toast");
let toastTimer;

function routeDistance(from, to) {
  const start = locations[from];
  const end = locations[to];
  const radians = (degrees) => degrees * Math.PI / 180;
  const latDelta = radians(end.lat - start.lat);
  const lonDelta = radians(end.lon - start.lon);
  const a = Math.sin(latDelta / 2) ** 2 +
    Math.cos(radians(start.lat)) * Math.cos(radians(end.lat)) *
    Math.sin(lonDelta / 2) ** 2;
  return Math.max(0.8, 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.22);
}

function estimateFare(distance, type) {
  const baseFare = type === "parcel" ? 100 : 80;
  const perKm = type === "parcel" ? 55 : 45;
  return Math.max(150, Math.round((baseFare + distance * perKm) / 5) * 5);
}

function updateEstimate() {
  const distance = routeDistance(pickup.value, dropoff.value);
  const fare = estimateFare(distance, rideType.value);
  distanceLabel.textContent = `Approx. ${distance.toFixed(1)} km`;
  fareLabel.textContent = `KES ${fare.toLocaleString("en-KE")}`;
  return { distance, fare };
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3800);
}

function addRideRow(ride) {
  return `<tr><td><span class="rider-cell"><span class="avatar rider-avatar ${ride.avatar}">${ride.initials}</span><span><strong>${ride.rider}</strong><small>⭐ ${ride.rating} · Boda</small></span></span></td><td>${ride.from} <span class="route-arrow">→</span> ${ride.to}</td><td>${ride.date}</td><td class="fare-cell">KES ${ride.fare.toLocaleString("en-KE")}</td><td><span class="status ${ride.status === "Requested" ? "status-pending" : "status-complete"}">${ride.status}</span></td>${ride.showMore ? '<td><button class="row-more" aria-label="Ride options">···</button></td>' : ""}</tr>`;
}

function renderRideHistory() {
  const rows = rides.map((ride) => addRideRow({ ...ride, showMore: true })).join("");
  document.querySelector("#ride-table-body").innerHTML = rows;
  document.querySelector("#all-rides-body").innerHTML = rides.map((ride) => addRideRow({ ...ride, showMore: false })).join("");
  document.querySelector("#ride-count").textContent = String(rides.length);
  document.querySelector("#total-rides").textContent = String(24 + Math.max(0, rides.length - 3));
}

function navigate(page) {
  document.querySelectorAll(".page-section").forEach((section) => section.classList.remove("active"));
  const target = document.querySelector(`#page-${page}`);
  if (!target) return;
  target.classList.add("active");
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });
  const activeLink = document.querySelector(`.nav-link[data-page="${page}"]`);
  document.querySelector("#breadcrumb-current").textContent = activeLink
    ? activeLink.textContent.trim().replace(/\s+\d+$/, "")
    : "Overview";
  document.querySelector("#sidebar").classList.remove("sidebar-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

pickup.addEventListener("change", updateEstimate);
dropoff.addEventListener("change", updateEstimate);
rideType.addEventListener("change", updateEstimate);

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (pickup.value === dropoff.value) {
    showToast("Choose two different locations for your ride.");
    dropoff.focus();
    return;
  }
  const { fare } = updateEstimate();
  const rider = { rider: "Finding a rider", initials: "SB", rating: "—", from: locations[pickup.value].name, to: locations[dropoff.value].name, fare, status: "Requested", avatar: "avatar-green", date: "Just now" };
  rides.unshift(rider);
  renderRideHistory();
  showToast(`Ride request added · approx. KES ${fare}. This demo does not dispatch a rider or process payment.`);
});

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => navigate(button.dataset.page));
});
document.querySelectorAll("[data-goto]").forEach((button) => {
  button.addEventListener("click", () => navigate(button.dataset.goto));
});
document.querySelector("#jump-to-book").addEventListener("click", () => {
  document.querySelector("#booking-panel").scrollIntoView({ behavior: "smooth", block: "center" });
  pickup.focus({ preventScroll: true });
});
document.querySelector("#menu-button").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("sidebar-open");
});
document.querySelectorAll("[data-contact]").forEach((button) => {
  button.addEventListener("click", () => {
    const subject = button.dataset.contact === "rider" ? "rider messaging" : button.dataset.contact === "share" ? "trip sharing" : "SACCO support";
    showToast(`${subject[0].toUpperCase()}${subject.slice(1)} needs your SACCO’s verified phone / WhatsApp details to be configured.`);
  });
});

updateEstimate();
renderRideHistory();
