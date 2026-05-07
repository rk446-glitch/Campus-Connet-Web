const pgFeatureData = [
  {
    name: "Maple Girls PG",
    area: "Lake View Road, 2.4 km from campus",
    rent: 8500,
    distance: 2.4,
    food: "Included",
    amenities: "AC Rooms, Wi-Fi, CCTV",
    contact: "+91 98777 55661",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Urban Nest PG",
    area: "Central Avenue, 1.8 km from campus",
    rent: 6800,
    distance: 1.8,
    food: "Not Included",
    amenities: "Laundry, Housekeeping, Wi-Fi",
    contact: "+91 95555 22001",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Scholars Stay PG",
    area: "Tech Park Lane, 4.8 km from campus",
    rent: 7200,
    distance: 4.8,
    food: "Included",
    amenities: "Gym, Food, Security, Wi-Fi",
    contact: "+91 90909 11110",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
  }
];

const pgFeatureCards = document.getElementById("pgFeatureCards");
const pgSearch = document.getElementById("pgSearch");
const pgBudgetFilter = document.getElementById("pgBudgetFilter");
const pgDistanceFilter = document.getElementById("pgDistanceFilter");
const foodFilter = document.getElementById("foodFilter");

function renderPgFeatureCards(data) {
  if (!data.length) {
    pgFeatureCards.innerHTML = '<div class="empty-state">No PG listings match your selected filters.</div>';
    return;
  }

  pgFeatureCards.innerHTML = data.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <span class="pill">Food: ${item.food}</span>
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

function applyPgFilters() {
  const searchValue = pgSearch.value.trim().toLowerCase();
  const budgetValue = pgBudgetFilter.value;
  const distanceValue = pgDistanceFilter.value;
  const foodValue = foodFilter.value;

  const filtered = pgFeatureData.filter((item) => {
    const searchMatch = !searchValue || [item.name, item.area, item.amenities]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
    const budgetMatch = budgetValue === "all" || item.rent <= Number(budgetValue);
    const distanceMatch = distanceValue === "all" || item.distance <= Number(distanceValue);
    const foodMatch = foodValue === "all" || item.food === foodValue;
    return searchMatch && budgetMatch && distanceMatch && foodMatch;
  });

  renderPgFeatureCards(filtered);
}

document.getElementById("pgSearchBtn").addEventListener("click", applyPgFilters);
pgSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyPgFilters();
});
pgBudgetFilter.addEventListener("change", applyPgFilters);
pgDistanceFilter.addEventListener("change", applyPgFilters);
foodFilter.addEventListener("change", applyPgFilters);

renderPgFeatureCards(pgFeatureData);
