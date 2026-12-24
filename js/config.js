// UBAH DATA DI FILE INI UNTUK SETIAP PESANAN BARU.
const invitationData = {
  groom: "Rizky",
  bride: "Nadya",
  date: "2027-06-20T08:00:00+07:00",
  dateLabel: "20 · 06 · 2027",
  dateLong: "Minggu, 20 Juni 2027",
  groomParents: "Bapak Budi & Ibu Ratna",
  brideParents: "Bapak Hendra & Ibu Sari",
  ceremony: {
    time: "09.00 WIB – selesai",
    place: "Masjid Al-Ikhlas, Jakarta",
    address: "Jl. Contoh No. 10, Jakarta"
  },
  reception: {
    time: "11.00 – 14.00 WIB",
    place: "Gedung Serbaguna, Jakarta",
    address: "Jl. Contoh No. 10, Jakarta"
  },
  mapsUrl: "https://maps.google.com/?q=Jakarta",
  bank: {
    name: "Bank BCA",
    accountNumber: "1234567890",
    accountHolder: "Andra Pratama"
  },
  music: "", // Contoh: "assets/music/wedding.mp3"
  // Foto bisa diganti dengan path file lokal, contoh: "assets/images/prewedding-1.jpg"
  photos: {
     hero: "assets/images/couple1.png",
  groom: "assets/images/groom.png",
  bride: "assets/images/bride.png",
  gallery: [
    "assets/images/couple2.png",
    "assets/images/couple3.png",
   
    "assets/images/couple4.png"
  ],

  // Pengaturan fokus posisi foto
  positions: {
    hero: "50% 20%",
    groom: "50% 50%",
    bride: "50% 50%",
    gallery: [
  "50% 25%",
  "50% 20%",
  "50% 30%"
]
  }

}
};

// AMBIL DATA DARI FORMULIR PELANGGAN
const savedDraft = localStorage.getItem("nikahinDraft");

if (savedDraft) {
  const customerData = JSON.parse(savedDraft);

  // Ganti nama pengantin
  invitationData.groom = customerData.groom;
  invitationData.bride = customerData.bride;

  // Ganti tanggal pernikahan
  if (customerData.date) {
    const [year, month, day] = customerData.date.split("-");

    const weddingDate = new Date(
      `${customerData.date}T12:00:00`
    );

    const formattedDate = weddingDate.toLocaleDateString(
      "id-ID",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

    invitationData.date = `${customerData.date}T${customerData.ceremonyTime}:00+07:00`;
    invitationData.dateLabel = `${day} · ${month} · ${year}`;
    invitationData.dateLong =
      formattedDate.charAt(0).toUpperCase() +
      formattedDate.slice(1);
  }

  // Ganti informasi akad
  invitationData.ceremony.time =
    customerData.ceremonyTime.replace(":", ".") +
    " WIB – selesai";

  invitationData.ceremony.place =
    customerData.ceremonyPlace;
}
