document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);
  

// Ambil data personalisasi dari browser
const savedDraft = localStorage.getItem("nikahinDraft");
const draft = savedDraft ? JSON.parse(savedDraft) : null;

// Salin data default sebagai dasar
const data = {
  ...invitationData,
  ceremony: { ...invitationData.ceremony },
  reception: { ...invitationData.reception },
};

// Jika ada data personalisasi, timpa data default
if (draft) {
  const weddingDate = new Date(`${draft.date}T00:00:00`);

  const dateLabel = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(weddingDate);

  const dateLong = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(weddingDate);

  data.groom = draft.groom;
  data.bride = draft.bride;
  data.photos.hero = draft.heroPhoto || data.photos.hero;
  data.photos.groom = draft.groomPhoto || data.photos.groom;
data.photos.bride = draft.bridePhoto || data.photos.bride;
data.photos.gallery = [
    draft.galleryPhoto1 || data.photos.gallery[0],
    draft.galleryPhoto2 || data.photos.gallery[1],
    draft.galleryPhoto3 || data.photos.gallery[2]
];
 data.groomFather = draft.groomFather;
data.groomMother = draft.groomMother;
data.brideFather = draft.brideFather;
data.brideMother = draft.brideMother;
  data.date = weddingDate.toISOString();
  data.dateLabel = dateLabel.replaceAll("/", " · ");
  data.dateLong = dateLong;

  data.ceremony.time = draft.ceremonyTime;
  data.ceremony.place = draft.ceremonyPlace;
  data.ceremony.address = draft.ceremonyAddress;

  data.reception.time = draft.receptionTime;
  data.reception.place = draft.receptionPlace;
  data.reception.address = draft.receptionAddress;

  data.mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${draft.receptionPlace}, ${draft.receptionAddress}`
  )}`;
}
  // Personalization nama tamu: ?to=Nama%20Tamu

// Tampilkan data personalisasi ke halaman undangan
const setText = (selector, value) => {
  $$(selector).forEach(el => {
    el.textContent = value ?? "";
  });
};

setText("[data-groom]", data.groom);
setText("[data-bride]", data.bride);
setText("[data-date-label]", data.dateLabel);
setText("[data-date-long]", data.dateLong);
setText("[data-event-date]", data.dateLong);
setText("[data-couple-names]", `${data.groom} & ${data.bride}`);
setText("[data-groom-parents]", data.groomParents);
setText("[data-bride-parents]", data.brideParents);
$("[data-ceremony-time]").textContent = data.ceremony.time;
$("[data-ceremony-place]").textContent = data.ceremony.place;
$("[data-ceremony-address]").textContent = data.ceremony.address;

$("[data-reception-time]").textContent = data.reception.time;
$("[data-reception-place]").textContent = data.reception.place;
$("[data-reception-address]").textContent = data.reception.address;

$("[data-bank-name]").textContent = data.bank.name;
$("#accountNumber").textContent = data.bank.accountNumber;
$("[data-account-holder]").textContent = data.bank.accountHolder;

$("#mapsLink").href = data.mapsUrl;

  const guest = new URLSearchParams(window.location.search).get("to");
  if (guest) $("#guestName").textContent = guest;

  // Apply optional image paths from config.
  const imageTargets = [
    [".hero-image", data.photos.hero],
    [".portrait-one", data.photos.groom],
    [".portrait-two", data.photos.bride],
    [".gallery-a", data.photos.gallery[0]],
    [".gallery-b", data.photos.gallery[1]],
    [".gallery-c", data.photos.gallery[2]]
  ];
  imageTargets.forEach(([selector, src]) => {
  if (src) {
    const el = $(selector);

    el.style.backgroundImage = `url("${src}")`;
    el.style.backgroundSize = selector.startsWith(".gallery-") ? "contain" : "cover";
    
const positions = {
  ".hero-image": data.photos.positions?.hero,
  ".portrait-one": data.photos.positions?.groom,
  ".portrait-two": data.photos.positions?.bride,
  ".gallery-a": data.photos.positions?.gallery?.[0],
  ".gallery-b": data.photos.positions?.gallery?.[1],
  ".gallery-c": data.photos.positions?.gallery?.[2]
};


el.style.backgroundPosition = positions[selector] || "center";

    el.classList.remove("image-placeholder");
  }
});



 // Galeri foto slideshow
const gallery = document.querySelector(".gallery-slider");

if (gallery) {
    const slides = gallery.querySelectorAll(".gallery-slide");
    const prevButton = document.querySelector(".gallery-prev");
    const nextButton = document.querySelector(".gallery-next");
    const dots = document.querySelectorAll(".gallery-dot");

    let currentSlide = 0;
    let autoSlide;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function startAutoSlide() {
        clearInterval(autoSlide);
        autoSlide = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 2000);
    }

    prevButton?.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startAutoSlide();
    });

    nextButton?.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoSlide();
        });
    });

    showSlide(0);
    startAutoSlide();
}


  const cover = $("#cover");
  const invitation = $("#invitation");
  const bottomNav = $("#bottomNav");
  const musicButton = $("#musicButton");
  const music = $("#weddingMusic");

  if (data.music) music.src = data.music;

  $("#openInvitation").addEventListener("click", async () => {
    cover.classList.add("doors-opening");
    cover.classList.add("cover-hidden");
    invitation.classList.remove("is-hidden");
    bottomNav.classList.remove("is-hidden");
    musicButton.classList.remove("is-hidden");
    document.body.classList.add("invitation-open");
    if (data.music) {
      try { await music.play(); musicButton.classList.add("playing"); }
      catch (error) { musicButton.classList.remove("playing"); }
    }
    setTimeout(() => cover.remove(), 2400);
  });

  musicButton.addEventListener("click", async () => {
    if (!data.music) {
      alert("Tambahkan file musik pada properti music di js/config.js.");
      return;
    }
    if (music.paused) {
      try { await music.play(); musicButton.classList.add("playing"); }
      catch (error) { console.warn("Musik tidak dapat diputar.", error); }
    } else {
      music.pause();
      musicButton.classList.remove("playing");
    }
  });

  // Countdown
  const targetDate = new Date(data.date).getTime();
  const pad = n => String(n).padStart(2, "0");
  function updateCountdown() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      ["#days", "#hours", "#minutes", "#seconds"].forEach(id => $(id).textContent = "00");
      return;
    }
    $("#days").textContent = String(Math.floor(diff / 86400000)).padStart(3, "0");
    $("#hours").textContent = pad(Math.floor(diff / 3600000) % 24);
    $("#minutes").textContent = pad(Math.floor(diff / 60000) % 60);
    $("#seconds").textContent = pad(Math.floor(diff / 1000) % 60);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Reveal-on-scroll
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revealObserver.observe(el));

  // Demo RSVP: local browser only. Connect a backend before accepting real orders.
  $("#rsvpForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = {
      name: form.get("name").trim(),
      attendance: form.get("attendance"),
      guests: form.get("guestCount"),
      createdAt: new Date().toISOString()
    };
    const records = JSON.parse(localStorage.getItem("nikahin_rsvp_demo") || "[]");
    records.push(response);
    localStorage.setItem("nikahin_rsvp_demo", JSON.stringify(records));
    $("#rsvpMessage").textContent = "Terima kasih, konfirmasi Anda tersimpan di perangkat ini (mode demo).";
    event.currentTarget.reset();
  });

  // Demo wishes: local browser only.
  const wishList = $("#wishList");
  function renderWishes() {
    const wishes = JSON.parse(localStorage.getItem("nikahin_wishes_demo") || "[]");
    wishList.innerHTML = "";
    wishes.slice().reverse().forEach(item => {
      const card = document.createElement("article");
      card.className = "wish-item";
      const name = document.createElement("strong");
      const message = document.createElement("p");
      name.textContent = item.name;
      message.textContent = item.message;
      card.append(name, message);
      wishList.append(card);
    });
  }
  $("#wishForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#wishName").value.trim();
    const message = $("#wishText").value.trim();
    if (!name || !message) return;
    const wishes = JSON.parse(localStorage.getItem("nikahin_wishes_demo") || "[]");
    wishes.push({ name, message, createdAt: new Date().toISOString() });
    localStorage.setItem("nikahin_wishes_demo", JSON.stringify(wishes));
    $("#wishMessage").textContent = "Ucapan tersimpan di perangkat ini (mode demo).";
    event.currentTarget.reset();
    renderWishes();
  });
  renderWishes();

  $("#copyAccount").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.bank.accountNumber);
      $("#copyAccount").textContent = "Nomor rekening tersalin ✓";
    } catch {
      $("#copyAccount").textContent = "Salin manual: " + data.bank.accountNumber;
    }
  });

  // Share the invitation URL.
  const shareUrl = window.location.href;
  const shareButton = document.createElement("button");
  shareButton.className = "share-floating";
  shareButton.type = "button";
  shareButton.textContent = "Bagikan ↗";
  shareButton.addEventListener("click", async () => {
    const shareData = { title: `${data.groom} & ${data.bride}`, text: "Undangan pernikahan kami", url: shareUrl };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (error) {}
    } else {
      try { await navigator.clipboard.writeText(shareUrl); shareButton.textContent = "Link tersalin ✓"; }
      catch { window.prompt("Salin link undangan ini:", shareUrl); }
    }
  });
  document.body.appendChild(shareButton);
});
