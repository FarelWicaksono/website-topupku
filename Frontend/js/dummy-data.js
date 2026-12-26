// Data sementara pembayaran & pesanan (daftar game ada di js/games-data.js)
const DUMMY_PAYMENTS = [
  { id: "qris", label: "QRIS" },
  { id: "dana", label: "DANA" },
  { id: "gopay", label: "GoPay" },
  { id: "bca", label: "Transfer Bank BCA" }
];

const DUMMY_ORDERS = [
  {
    orderId: "SBE-1001",
    game: "Mobile Legends",
    nominal: "86 Diamonds",
    total: 20000,
    status: "Berhasil"
  },
  {
    orderId: "SBE-1002",
    game: "Steam Wallet IDR",
    nominal: "Rp 60.000",
    total: 62000,
    status: "Menunggu Pembayaran"
  }
];
