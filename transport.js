const transportFeatureData = [
  {
    name: "Campus Shuttle Bus",
    type: "Bus",
    route: "Main Gate -> Library -> Tech Block -> Hostel Zone",
    fare: 15,
    frequency: 20,
    timings: "7:00 AM - 9:00 PM",
    contact: "+91 99881 11122",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "City Connect Mini Bus",
    type: "Bus",
    route: "Campus -> Railway Station -> City Center",
    fare: 20,
    frequency: 30,
    timings: "6:30 AM - 8:30 PM",
    contact: "+91 98760 44551",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Student Cab Pool",
    type: "Cab",
    route: "City Center <-> Campus",
    fare: 70,
    frequency: 15,
    timings: "8:00 AM - 10:00 PM",
    contact: "+91 98111 33221",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "QuickRide Auto Share",
    type: "Auto",
    route: "Metro Stop -> Campus Gate",
    fare: 30,
    frequency: 10,
    timings: "7:00 AM - 11:00 PM",
    contact: "+91 97654 22003",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0e6e89?auto=format&fit=crop&w=900&q=80"
  }
];

const transportFeatureCards = document.getElementById("transportFeatureCards");
const transportSearch = document.getElementById("transportSearch");
const transportTypeFilter = document.getElementById("transportTypeFilter");
const transportFareFilter = document.getElementById("transportFareFilter");
const transportFrequencyFilter = document.getElementById("transportFrequencyFilter");

function renderTransportFeatureCards(data) {
  if (!data.length) {
    transportFeatureCards.innerHTML = '<div class="empty-state">No transport options match your selected filters.</div>';
    return;
  }

  transportFeatureCards.innerHTML = data.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <span class="pill">${item.type}</span>
        <p class="meta">Route: ${item.route}</p>
        <p class="meta">Fare: Rs. ${item.fare} / ride</p>
        <p class="meta">Frequency: Every ${item.frequency} mins</p>
        <p class="meta">Timings: ${item.timings}</p>
        <p class="meta">Contact: ${item.contact}</p>
        <div class="card-actions">
          <button class="btn btn-primary">Book</button>
          <button class="btn btn-outline">Contact</button>
        </div>
      </div>
    </article>
  `).join("");
}

function applyTransportFilters() {
  const searchValue = transportSearch.value.trim().toLowerCase();
  const typeValue = transportTypeFilter.value;
  const fareValue = transportFareFilter.value;
  const frequencyValue = transportFrequencyFilter.value;

  const filtered = transportFeatureData.filter((item) => {
    const searchMatch = !searchValue || [item.name, item.route, item.type]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
    const typeMatch = typeValue === "all" || item.type === typeValue;
    const fareMatch = fareValue === "all" || item.fare <= Number(fareValue);
    const frequencyMatch = frequencyValue === "all" || item.frequency <= Number(frequencyValue);
    return searchMatch && typeMatch && fareMatch && frequencyMatch;
  });

  renderTransportFeatureCards(filtered);
}

document.getElementById("transportSearchBtn").addEventListener("click", applyTransportFilters);
transportSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyTransportFilters();
});
transportTypeFilter.addEventListener("change", applyTransportFilters);
transportFareFilter.addEventListener("change", applyTransportFilters);
transportFrequencyFilter.addEventListener("change", applyTransportFilters);

renderTransportFeatureCards(transportFeatureData);
