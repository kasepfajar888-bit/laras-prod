"use strict";
/* Seed data — ported 1:1 from the static build's seedProducts(),
 * DEFAULT_RATES and default payCfg so the production store opens with
 * exactly the same catalog and settings as the demo. */
function seedProducts() {
  var raw = [
    { name: "Dress Midi Floral Rust", cat: "Dress", price: 189000, old: 259000, desc: "Dress midi georgette motif floral dengan lengan puff dan potongan fit & flare. Jatuhnya flowy, cocok buat acara siang sampai sore.", img: "dress-floral", cp: { Rust: "dress-floral", Hitam: "dress-hitam", "Putih Rose": "dress-putih-rose" }, sizes: ["S", "M", "L", "XL"], colors: [["Rust", "#b4552d"], ["Hitam", "#26221f"], ["Putih Rose", "#f3e3da"]], stock: 14, flash: true, out: [["XL", "Hitam"]] },
    { name: "Blouse Satin Sky", cat: "Atasan", price: 139000, old: null, desc: "Blouse satin lengan panjang dengan kerah drape yang jatuh lembut. Kilau halusnya bikin tampilan kantor sampai dinner tetap rapi.", img: "blouse-satin", cp: { "Sky Blue": "blouse-satin", Maroon: "blouse-maroon", Champagne: "blouse-champagne" }, sizes: ["S", "M", "L", "XL"], colors: [["Sky Blue", "#a8c4dd"], ["Maroon", "#6e1423"], ["Champagne", "#e3cfa8"]], stock: 9, flash: false, out: [] },
    { name: "Rok Plisket Midi", cat: "Bawahan", price: 119000, old: 159000, desc: "Rok plisket midi A-line dengan pinggang high-waist. Lipitnya rapat dan tidak mudah kusut, gampang dipadukan dengan atasan apa pun.", img: "rok-plisket", cp: { "Dusty Pink": "rok-dusty-pink", Krem: "rok-plisket", Hitam: "rok-hitam", Sage: "rok-sage" }, sizes: ["All Size"], colors: [["Dusty Pink", "#d9a7a0"], ["Krem", "#e8dcc8"], ["Hitam", "#26221f"], ["Sage", "#9caf88"]], stock: 3, flash: true, out: [["All Size", "Sage"], ["All Size", "Hitam"]] },
    { name: "Cardigan Rajut Beige", cat: "Outer", price: 165000, old: null, desc: "Cardigan rajut longgar dengan kancing besar dan dua saku tempel. Hangatnya pas untuk ruangan ber-AC dan layering harian.", img: "cardigan", cp: { Beige: "cardigan", Krem: "cardigan-krem", Pink: "cardigan-pink" }, sizes: ["M", "L", "XL"], colors: [["Beige", "#d8c3a5"], ["Krem", "#efe6d8"], ["Pink", "#eec9c5"]], stock: 0, flash: false, out: [] },
    { name: "Set Linen Kemeja + Celana", cat: "Setelan", price: 249000, old: 329000, desc: "Satu set kemeja linen longgar dan celana wide-leg warna oatmeal. Adem, ringan, dan kelihatan mahal tanpa usaha berlebih.", img: "set-linen", cp: { Oatmeal: "set-oatmeal", Putih: "set-linen" }, sizes: ["S", "M", "L"], colors: [["Oatmeal", "#ddd0ba"], ["Putih", "#f7f4ee"]], stock: 7, flash: true, out: [] },
    { name: "Celana Kulot Wide-Leg Cokelat", cat: "Bawahan", price: 129000, old: null, desc: "Kulot high-waist potongan wide-leg dengan lipit depan dan saku samping. Bahannya jatuh, tidak menerawang, dan nyaman seharian.", img: "kulot", cp: { Cokelat: "kulot", Hitam: "kulot-hitam" }, sizes: ["S", "M", "L", "XL"], colors: [["Cokelat", "#7a5c48"], ["Hitam", "#26221f"]], stock: 11, flash: false, out: [] },
    { name: "Gamis Navy Tali Pinggang", cat: "Gamis", price: 219000, old: null, desc: "Gamis panjang navy dengan detail tali di pinggang dan rok plisket yang jatuh sampai mata kaki. Potongan sopan, tetap anggun.", img: "gamis", cp: { Navy: "gamis", Mauve: "gamis-mauve" }, sizes: ["M", "L", "XL"], colors: [["Navy", "#26324e"], ["Mauve", "#b08d94"]], stock: 5, flash: false, out: [["XL", "Mauve"]] },
    { name: "Set Blazer Navy", cat: "Setelan", price: 299000, old: 399000, desc: "Setelan blazer fitted dan celana bahan warna navy. Untuk meeting, presentasi, dan acara formal yang butuh kesan tegas.", img: "blazer", cp: { Navy: "blazer" }, sizes: ["S", "M", "L"], colors: [["Navy", "#26324e"]], stock: 0, flash: false, out: [] },
  ];
  return raw.map(function (p, i) {
    var combos = [];
    p.sizes.forEach(function (s) {
      p.colors.forEach(function (c) {
        combos.push({ size: s, color: c[0] });
      });
    });
    var zero = {};
    (p.out || []).forEach(function (o) {
      zero[o[0] + "|" + o[1]] = 1;
    });
    var open = combos.filter(function (c) {
      return !zero[c.size + "|" + c.color];
    });
    var targets = open.length ? open : combos;
    var base = targets.length ? Math.floor(p.stock / targets.length) : 0,
      rest = targets.length ? p.stock % targets.length : 0,
      assigned = {};
    targets.forEach(function (c, idx) {
      assigned[c.size + "|" + c.color] = base + (idx < rest ? 1 : 0);
    });
    var variants = combos.map(function (c) {
      return { size: c.size, color: c.color, stock: assigned[c.size + "|" + c.color] || 0 };
    });
    var colors = p.colors.map(function (c) {
      return { name: c[0], hex: c[1] };
    });
    var cp = {};
    Object.keys(p.cp).forEach(function (k) {
      cp[k] = p.cp[k];
    });
    return { id: i + 1, name: p.name, category: p.cat, price: p.price, originalPrice: p.old, description: p.desc, imageKey: p.img, colorPhotos: cp, sizes: p.sizes.slice(), colors: colors, variants: variants, weightGrams: 500, isFlashSale: !!p.flash };
  });
}

var DEFAULT_RATES = {
  jne: { jawa: 10000, sumatra: 18000, kalimantan: 25000, sulawesi: 27000, bali_nt: 16000, papua_maluku: 55000 },
  jnt: { jawa: 9000, sumatra: 17000, kalimantan: 24000, sulawesi: 26000, bali_nt: 15000, papua_maluku: 52000 },
  anteraja: { jawa: 9500, sumatra: 17500, kalimantan: 24500, sulawesi: 26500, bali_nt: 15500, papua_maluku: 54000 },
  sicepat: { jawa: 11000, sumatra: 19000, kalimantan: 26000, sulawesi: 28000, bali_nt: 17000, papua_maluku: 58000 },
};

function defaultShipCfg() {
  return {
    originCity: "Bandung, Jawa Barat",
    freeThreshold: 300000,
    rates: JSON.parse(JSON.stringify(DEFAULT_RATES)),
  };
}

function defaultPayCfg() {
  return {
    transfer: "BCA 0001112223 a.n. LARAS Fashion",
    dana: "0858-6392-9641 a.n. LARAS Fashion",
    ovo: "0858-6392-9641 a.n. LARAS Fashion",
    gopay: "0858-6392-9641 a.n. LARAS Fashion",
    qris: "Kode QRIS LARAS Fashion — minta kode QR-nya ke admin lewat WhatsApp (0858-6392-9641), lalu scan dan bayar pas nominal total pesanan.",
  };
}

module.exports = { seedProducts, defaultShipCfg, defaultPayCfg, DEFAULT_RATES };
