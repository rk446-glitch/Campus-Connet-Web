const messFeatureData = [
  {
    name: "Healthy Spoon Mess",
    menu: "Paneer Thali, Rajma Rice, Veg Pulao",
    monthlyPlan: 2000,
    hygiene: 4.7,
    plans: "Daily, Weekly, Monthly",
    contact: "+91 91234 10001",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Campus Tiffin Hub",
    menu: "South Indian Combo, North Meals, Mini Thali",
    monthlyPlan: 1800,
    hygiene: 4.3,
    plans: "Daily, Weekly",
    contact: "+91 93333 12009",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Green Bowl Student Mess",
    menu: "Balanced Veg Meals, Rotis, Seasonal Curry",
    monthlyPlan: 2200,
    hygiene: 4.5,
    plans: "Weekly, Monthly",
    contact: "+91 90777 33445",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Urban Meal Box",
    menu: "Mini Meals, Protein Lunch, Evening Snacks",
    monthlyPlan: 2600,
    hygiene: 4.1,
    plans: "Daily, Monthly",
    contact: "+91 98989 40012",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80"
  }
];

const messFeatureCards = document.getElementById("messFeatureCards");
const messSearch = document.getElementById("messSearch");
const messBudgetFilter = document.getElementById("messBudgetFilter");
const messHygieneFilter = document.getElementById("messHygieneFilter");
const messPlanFilter = document.getElementById("messPlanFilter");

function renderMessFeatureCards(data) {
  if (!data.length) {
    messFeatureCards.innerHTML = '<div class="empty-state">No mess services match your selected filters.</div>';
    return;
  }

  messFeatureCards.innerHTML = data.map((item) => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-content">
        <h4>${item.name}</h4>
        <span class="pill">Hygiene ${item.hygiene}/5</span>
        <p class="meta">Menu: ${item.menu}</p>
        <p class="meta">Monthly Plan: Rs. ${item.monthlyPlan}</p>
        <p class="meta">Plans: ${item.plans}</p>
        <p class="meta">Contact: ${item.contact}</p>
        <div class="card-actions">
          <button class="btn btn-primary">Subscribe</button>
          <button class="btn btn-outline">Call</button>
        </div>
      </div>
    </article>
  `).join("");
}

function applyMessFilters() {
  const searchValue = messSearch.value.trim().toLowerCase();
  const budgetValue = messBudgetFilter.value;
  const hygieneValue = messHygieneFilter.value;
  const planValue = messPlanFilter.value;

  const filtered = messFeatureData.filter((item) => {
    const searchMatch = !searchValue || [item.name, item.menu, item.plans]
      .join(" ")
      .toLowerCase()
      .includes(searchValue);
    const budgetMatch = budgetValue === "all" || item.monthlyPlan <= Number(budgetValue);
    const hygieneMatch = hygieneValue === "all" || item.hygiene >= Number(hygieneValue);
    const planMatch = planValue === "all" || item.plans.includes(planValue);
    return searchMatch && budgetMatch && hygieneMatch && planMatch;
  });

  renderMessFeatureCards(filtered);
}

document.getElementById("messSearchBtn").addEventListener("click", applyMessFilters);
messSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyMessFilters();
});
messBudgetFilter.addEventListener("change", applyMessFilters);
messHygieneFilter.addEventListener("change", applyMessFilters);
messPlanFilter.addEventListener("change", applyMessFilters);

renderMessFeatureCards(messFeatureData);
