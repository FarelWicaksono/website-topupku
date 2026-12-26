// Logika halaman Top-Up dinamis berdasarkan parameter ?game=
let currentGame = null;
let selectedNominal = null;
let selectedPayment = null;

function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function renderAccountFields(fields) {
  const container = document.getElementById("account-fields");
  container.innerHTML = "";

  fields.forEach(function (field) {
    const wrapper = document.createElement("div");
    wrapper.className = "account-field";

    const label = document.createElement("label");
    label.htmlFor = field.id;
    label.textContent = field.label;

    const input = document.createElement("input");
    input.type = "text";
    input.id = field.id;
    input.placeholder = field.placeholder;
    input.required = true;

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    container.appendChild(wrapper);
  });
}

function renderNominals(nominals) {
  const container = document.getElementById("nominal-list");
  container.innerHTML = "";

  nominals.forEach(function (nominal) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = nominal.label + " - " + formatRupiah(nominal.price);

    button.addEventListener("click", function () {
      container.querySelectorAll(".option-button").forEach(function (item) {
        item.classList.remove("selected");
      });
      button.classList.add("selected");
      selectedNominal = nominal;
    });

    container.appendChild(button);
  });
}

function renderPayments(payments) {
  const container = document.getElementById("payment-list");
  container.innerHTML = "";

  payments.forEach(function (payment) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = payment.label;

    button.addEventListener("click", function () {
      container.querySelectorAll(".option-button").forEach(function (item) {
        item.classList.remove("selected");
      });
      button.classList.add("selected");
      selectedPayment = payment;
    });

    container.appendChild(button);
  });
}

document.addEventListener("DOMContentLoaded", async function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("game") || "mobile-legends";

  currentGame = await getGameBySlug(slug);
  if (!currentGame) {
    document.getElementById("game-title").textContent = "Game tidak ditemukan.";
    return;
  }

  document.getElementById("game-title").textContent = currentGame.name;
  document.getElementById("game-category").textContent = currentGame.publisher;

  renderAccountFields(currentGame.fields);
  renderNominals(currentGame.nominals);
  renderPayments(DUMMY_PAYMENTS);

  const orderForm = document.getElementById("order-form");
  orderForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!selectedNominal || !selectedPayment) {
      alert("Pilih nominal dan metode pembayaran terlebih dahulu.");
      return;
    }

    const email = document.getElementById("buyer-email").value.trim();
    const result = await createOrder({
      gameSlug: currentGame.slug,
      gameName: currentGame.name,
      nominalId: selectedNominal.id,
      nominalLabel: selectedNominal.label,
      paymentId: selectedPayment.id,
      total: selectedNominal.price,
      email: email
    });

    document.getElementById("receipt-order-id").textContent = result.orderId;
    document.getElementById("receipt-game").textContent = result.game;
    document.getElementById("receipt-nominal").textContent = result.nominal;
    document.getElementById("receipt-total").textContent = formatRupiah(result.total);
    document.getElementById("receipt-box").hidden = false;
  });
});
