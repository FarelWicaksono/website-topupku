// Kumpulan fungsi komunikasi ke API backend (atau data dummy)
async function getGames(category) {
  if (APP_CONFIG.useDummyData) {
    if (!category) {
      return DUMMY_GAMES;
    }
    return DUMMY_GAMES.filter(function (game) {
      return game.category === category;
    });
  }

  const response = await fetch(APP_CONFIG.apiBaseUrl + "/games?category=" + encodeURIComponent(category));
  return response.json();
}

async function getGameBySlug(slug) {
  if (APP_CONFIG.useDummyData) {
    return DUMMY_GAMES.find(function (game) {
      return game.slug === slug;
    }) || null;
  }

  const response = await fetch(APP_CONFIG.apiBaseUrl + "/games/" + encodeURIComponent(slug));
  return response.json();
}

async function createOrder(payload) {
  if (APP_CONFIG.useDummyData) {
    const newOrder = {
      orderId: "SBE-" + Math.floor(1000 + Math.random() * 9000),
      game: payload.gameName,
      nominal: payload.nominalLabel,
      total: payload.total,
      status: "Menunggu Pembayaran"
    };
    DUMMY_ORDERS.unshift(newOrder);
    return newOrder;
  }

  const response = await fetch(APP_CONFIG.apiBaseUrl + "/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
}

async function findOrderById(orderId) {
  if (APP_CONFIG.useDummyData) {
    return DUMMY_ORDERS.find(function (order) {
      return order.orderId.toLowerCase() === orderId.toLowerCase();
    }) || null;
  }

  const response = await fetch(APP_CONFIG.apiBaseUrl + "/orders/" + encodeURIComponent(orderId));
  return response.json();
}

async function getOrderHistory() {
  if (APP_CONFIG.useDummyData) {
    return DUMMY_ORDERS;
  }

  const response = await fetch(APP_CONFIG.apiBaseUrl + "/orders/history");
  return response.json();
}
