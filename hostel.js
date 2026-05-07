const hostelFeatureData = [
  {
    name: "North Point Hostel",
    area: "North Gate, 1.1 km from campus",
    rent: 5600,
    distance: 1.1,
    sharing: "Triple",
    amenities: "Wi-Fi, CCTV, Laundry, Study Hall",
    contact: "+91 90001 22331",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Scholars Residency Hostel",
    area: "Lake Avenue, 2.8 km from campus",
    rent: 7600,
    distance: 2.8,
    sharing: "Double",
    amenities: "Mess, Power Backup, Housekeeping",
    contact: "+91 90001 88992",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Prime Boys Hostel",
    area: "Tech Street, 4.2 km from campus",
    rent: 9200,
    distance: 4.2,
    sharing: "Single",
    amenities: "AC Rooms, Gym, Wi-Fi, Shuttle",
    contact: "+91 90003 45211",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
  }
];

const hostelFeatureCards = document.getElementById("hostelFeatureCards");
const hostelSearch = document.getElementById("hostelSearch");
const hostelBudgetFilter = document.getElementById("hostelBudgetFilter");
const hostelDistanceFilter = document.getElementById("hostelDistanceFilter");
const sharingFilter = document.getElementById("sharingFilter");

function renderHostelFeatureCards(data) {
  if (!data.length) {
    hostelFeatureCards.innerHTML = '<div class="empty-state">No hostels match your current filters.</div>';
    return;
  }

  hostelFeatureCards.innerHTML = data.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <span class="pill">${item.sharing} Sharing</span>
        <p class="meta">Location: ${item.area}</p>
        <p class="meta">Rent: Rs. ${item.rent} / month</p>
        <p class="meta">Amenities: ${item.amenities}</p>
        <p class="meta">Contact: ${item.contact}</p>
        <div class="card-actions">
          <button class="btn btn-primary">View Details</button>
          <button class="btn btn-outline">Call</button>
        </div>
      </div>
    </article>
  `).join("");
}

function applyHostelFilters() {
  const searchValue = hostelSearch.value.trim().toLowerCase();
  const budgetValue = hostelBudgetFilter.value;
  const distanceValue = hostelDistanceFilter.value;
  const sharingValue = sharingFilter.value;

  const filtered = hostelFeatureData.filter((item) => {
    const searchMatch = !searchValue || [item.name, item.area, item.amenities]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
    const budgetMatch = budgetValue === "all" || item.rent <= Number(budgetValue);
    const distanceMatch = distanceValue === "all" || item.distance <= Number(distanceValue);
    const sharingMatch = sharingValue === "all" || item.sharing === sharingValue;
    return searchMatch && budgetMatch && distanceMatch && sharingMatch;
  });

  renderHostelFeatureCards(filtered);
}

document.getElementById("hostelSearchBtn").addEventListener("click", applyHostelFilters);
hostelSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyHostelFilters();
});
hostelBudgetFilter.addEventListener("change", applyHostelFilters);
hostelDistanceFilter.addEventListener("change", applyHostelFilters);
sharingFilter.addEventListener("change", applyHostelFilters);

renderHostelFeatureCards(hostelFeatureData);
