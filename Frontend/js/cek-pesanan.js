// Logika halaman Cek Pesanan & Riwayat Akun (wajib login)
function renderOrderHistory(orders) {
  const container = document.getElementById("order-history");
  container.innerHTML = "";

  if (orders.length === 0) {
    container.innerHTML = "<p>Belum ada riwayat pesanan.</p>";
    return;
  }

  orders.forEach(function (order) {
    const item = document.createElement("div");
    item.className = "history-item";
    item.innerHTML =
      "<strong>" + order.orderId + "</strong>" +
      "<p>" + order.game + " - " + order.nominal + "</p>" +
      "<p>Status: " + order.status + "</p>";
    container.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", async function () {
  if (!requireLogin()) {
    return;
  }

  const history = await getOrderHistory();
  renderOrderHistory(history);

  const searchForm = document.getElementById("search-order-form");
  searchForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const orderId = document.getElementById("order-id-input").value.trim();
    const resultContainer = document.getElementById("order-result");
    const order = await findOrderById(orderId);

    if (!order) {
      resultContainer.innerHTML = "<p>Pesanan dengan ID tersebut tidak ditemukan.</p>";
      return;
    }

    resultContainer.innerHTML =
      "<div class=\"history-item\">" +
      "<strong>" + order.orderId + "</strong>" +
      "<p>" + order.game + " - " + order.nominal + "</p>" +
      "<p>Status: " + order.status + "</p>" +
      "</div>";
  });
});
