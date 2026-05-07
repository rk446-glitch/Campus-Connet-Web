let hostelData = [];
let messData = [];
let transportData = [];

const hostelCards = document.getElementById("hostelCards");
const messCards = document.getElementById("messCards");
const transportCards = document.getElementById("transportCards");

const typeFilter = document.getElementById("typeFilter");
const budgetFilter = document.getElementById("budgetFilter");
const distanceFilter = document.getElementById("distanceFilter");
const globalSearch = document.getElementById("globalSearch");

async function fetchData() {
  try {
    const [hostelsRes, messRes, transportRes] = await Promise.all([
      fetch("http://localhost:5000/api/hostels"),
      fetch("http://localhost:5000/api/mess"),
      fetch("http://localhost:5000/api/transport")
    ]);

    hostelData = await hostelsRes.json();
    messData = await messRes.json();
    transportData = await transportRes.json();

    renderHostels(hostelData);
    renderMess();
    renderTransport();
  } catch (error) {
    console.error("Error fetching data:", error);
    // Fallback to static data if API fails
    hostelData = [
      {
        name: "GreenNest Boys Hostel",
        type: "Hostel",
        location: "North Gate, 1.2 km from campus",
        rent: 5800,
        distance: 1.2,
        amenities: "Wi-Fi, Laundry, Study Room",
        contact: "+91 99001 22334",
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Maple Girls PG",
        type: "PG",
        location: "Lake View Road, 2.4 km from campus",
        rent: 8500,
        distance: 2.4,
        amenities: "Food Included, CCTV, AC Rooms",
        contact: "+91 98777 55661",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Scholars Stay PG",
        type: "PG",
        location: "Tech Park Lane, 4.8 km from campus",
        rent: 7200,
        distance: 4.8,
        amenities: "Wi-Fi, Gym, Housekeeping",
        contact: "+91 90909 11110",
        image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80"
      }
    ];

    messData = [
      {
        name: "Healthy Spoon Mess",
        menu: "Mon: Paneer | Tue: Rajma | Wed: Veg Thali",
        pricing: "Rs. 75 per meal / Rs. 2,000 monthly",
        hygiene: "4.7/5",
        reviews: "230 reviews",
        plans: "Daily + Weekly + Monthly plans",
        contact: "+91 91234 10001",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Campus Tiffin Hub",
        menu: "Breakfast Combo, South Indian, North Meals",
        pricing: "Rs. 65 per meal / Rs. 1,800 monthly",
        hygiene: "4.3/5",
        reviews: "140 reviews",
        plans: "Daily + Weekly",
        contact: "+91 93333 12009",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
      }
    ];

    transportData = [
      {
        name: "Campus Shuttle Bus",
        route: "Main Gate -> Library -> Tech Block -> Hostel Zone",
        timing: "Every 20 mins (7:00 AM - 9:00 PM)",
        fare: "Rs. 15 per ride",
        booking: "Pass counter: +91 99881 11122",
        live: "On-time: 92% this week",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Student Cab Pool",
        route: "City Center <-> Campus",
        timing: "Peak slots: 8-10 AM, 5-8 PM",
        fare: "Rs. 70 shared / Rs. 130 private",
        booking: "App Booking: +91 98111 33221",
        live: "3 cabs available nearby",
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80"
      }
    ];

    renderHostels(hostelData);
    renderMess();
    renderTransport();
  }
}

function emptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}

function renderHostels(data) {
  if (!data.length) {
    hostelCards.innerHTML = emptyState("No accommodations match your current filters.");
    return;
  }

  hostelCards.innerHTML = data.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <span class="pill">${item.type}</span>
        <p class="meta">Location: ${item.location}</p>
        <p class="meta">Rent: Rs. ${item.rent} / month</p>
        <p class="meta">Amenities: ${item.amenities}</p>
        <p class="meta">Contact: ${item.contact}</p>
      </div>
    </article>
  `).join("");
}

function renderMess() {
  messCards.innerHTML = messData.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <p class="meta"><strong>Menu:</strong> ${item.menu}</p>
        <p class="meta"><strong>Pricing:</strong> ${item.pricing}</p>
        <p class="meta"><strong>Hygiene:</strong> ${item.hygiene} | ${item.reviews}</p>
        <p class="meta"><strong>Meal Plans:</strong> ${item.plans}</p>
        <div class="card-actions">
          <button class="btn btn-primary">Subscribe</button>
          <button class="btn btn-outline">Call</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderTransport() {
  transportCards.innerHTML = transportData.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <p class="meta"><strong>Route:</strong> ${item.route}</p>
        <p class="meta"><strong>Timings:</strong> ${item.timing}</p>
        <p class="meta"><strong>Fare:</strong> ${item.fare}</p>
        <p class="meta"><strong>Booking:</strong> ${item.booking}</p>
        <p class="meta"><strong>Live Update:</strong> ${item.live}</p>
        <div class="card-actions">
          <button class="btn btn-primary">Book</button>
          <button class="btn btn-outline">Contact</button>
        </div>
      </div>
    </article>
  `).join("");
}

function applyFilters() {
  const typeValue = typeFilter.value;
  const budgetValue = budgetFilter.value;
  const distanceValue = distanceFilter.value;
  const searchValue = globalSearch.value.trim().toLowerCase();

  const filtered = hostelData.filter((item) => {
    const typeMatch = typeValue === "all" || item.type === typeValue;
    const budgetMatch = budgetValue === "all" || item.rent <= Number(budgetValue);
    const distanceMatch = distanceValue === "all" || item.distance <= Number(distanceValue);
    const searchMatch = !searchValue || [item.name, item.location, item.amenities]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
    return typeMatch && budgetMatch && distanceMatch && searchMatch;
  });

  renderHostels(filtered);
}

typeFilter.addEventListener("change", applyFilters);
budgetFilter.addEventListener("change", applyFilters);
distanceFilter.addEventListener("change", applyFilters);
document.getElementById("searchBtn").addEventListener("click", applyFilters);
globalSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyFilters();
});

const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
document.getElementById("loginBtn").addEventListener("click", () => {
  authTitle.textContent = "Login";
  authModal.classList.remove("hidden");
});

document.getElementById("signupBtn").addEventListener("click", () => {
  window.location.href = "signup.html";
});

document.getElementById("closeModal").addEventListener("click", () => {
  authModal.classList.add("hidden");
});

document.getElementById("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.querySelector("#authForm input[type='email']").value;
  const password = document.querySelector("#authForm input[type='password']").value;

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Login successful!");
      authModal.classList.add("hidden");
      // TODO: Store token and update UI for logged in user
    } else {
      alert(data.message || "Login failed");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  }
});

window.addEventListener("click", (e) => {
  if (e.target === authModal) authModal.classList.add("hidden");
});

fetchData();