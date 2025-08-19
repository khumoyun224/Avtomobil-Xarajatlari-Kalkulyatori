const expenseForm = document.getElementById("expenseForm");
const expenseTableBody = document.querySelector("#expenseTable tbody");
const totalExpenseEl = document.getElementById("totalExpense");
const averageExpenseEl = document.getElementById("averageExpense");
const maxCategoryEl = document.getElementById("maxCategory");
const ctx = document.getElementById("expenseChart").getContext("2d");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

// Formdan ma'lumot olish
expenseForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const fuel = parseInt(document.getElementById("fuel").value);
  const repair = parseInt(document.getElementById("repair").value);
  const total = fuel + repair;
  const date = new Date().toLocaleDateString();

  const newExpense = { date, fuel, repair, total };
  expenses.push(newExpense);

  localStorage.setItem("expenses", JSON.stringify(expenses));

  renderTable();
  renderStats();
  renderChart();

  expenseForm.reset();
});

// Jadvalni chiqarish
function renderTable() {
  expenseTableBody.innerHTML = "";
  expenses.forEach(exp => {
    const row = `
      <tr>
        <td>${exp.date}</td>
        <td>${exp.fuel}</td>
        <td>${exp.repair}</td>
        <td>${exp.total}</td>
      </tr>
    `;
    expenseTableBody.innerHTML += row;
  });
}

// Statistikani chiqarish
function renderStats() {
  const totalSum = expenses.reduce((acc, e) => acc + e.total, 0);
  const avg = expenses.length ? (totalSum / expenses.length).toFixed(2) : 0;

  const fuelSum = expenses.reduce((acc, e) => acc + e.fuel, 0);
  const repairSum = expenses.reduce((acc, e) => acc + e.repair, 0);

  let maxCat = "-";
  if (fuelSum > repairSum) maxCat = "Yoqilg‘i";
  else if (repairSum > fuelSum) maxCat = "Ta’mirlash";
  else if (fuelSum === repairSum && fuelSum !== 0) maxCat = "Ikkalasi teng";

  totalExpenseEl.textContent = totalSum + " so‘m";
  averageExpenseEl.textContent = avg + " so‘m";
  maxCategoryEl.textContent = maxCat;
}

// Grafik
function renderChart() {
  const labels = expenses.map(e => e.date);
  const fuelData = expenses.map(e => e.fuel);
  const repairData = expenses.map(e => e.repair);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Yoqilg‘i",
          data: fuelData,
          borderColor: "#2980b9",
          backgroundColor: "rgba(41,128,185,0.3)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Ta’mirlash",
          data: repairData,
          borderColor: "#e74c3c",
          backgroundColor: "rgba(231,76,60,0.3)",
          fill: true,
          tension: 0.3
        }
      ]
    }
  });
}

// Boshlang‘ich yuklash
renderTable();
renderStats();
renderChart();
