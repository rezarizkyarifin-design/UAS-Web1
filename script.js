function revealAndScroll(id){
  const hidden=document.getElementById('hidden-content');
  hidden.classList.remove('hidden');

  // PLAY MUSIC SETELAH INTERAKSI USER
  const music = document.getElementById("bg-music");
  music.play();

  setTimeout(()=>document.getElementById(id).scrollIntoView({behavior:'smooth'}),300);
}

/* Scroll animation */
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('show');
  });
},{threshold:.2});

document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));

/* RSVP UCAPAN */
const doaForm = document.getElementById("doa-form");
const doaFeedback = document.getElementById("doa-feedback");
const listUcapan = document.getElementById("listUcapan");

doaForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = doaForm.name.value.trim();
  const message = doaForm.message.value.trim();

  if (!name || !message) return;

  // Buat elemen ucapan
  const ucapanItem = document.createElement("div");
  ucapanItem.classList.add("ucapan-item");

  const time = new Date().toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  ucapanItem.innerHTML = `
    <h4>${name}</h4>
    <p>${message}</p>
    <div class="ucapan-time">${time}</div>
  `;

  // Masukkan ke daftar ucapan (paling atas)
  listUcapan.prepend(ucapanItem);

  // Feedback
  doaFeedback.textContent = "Terima kasih atas doa dan ucapannya 🤍";

  doaForm.reset();
});



/* MUSIC MP3 */
const music = document.getElementById("bg-music");
const toggleBtn = document.getElementById("music-toggle");
const muteBtn = document.getElementById("music-mute");

let isPlaying = false;

// Play / Pause
toggleBtn.onclick = () => {
  if (!isPlaying) {
    music.play();
    toggleBtn.textContent = "⏸️";
    isPlaying = true;
  } else {
    music.pause();
    toggleBtn.textContent = "▶️";
    isPlaying = false;
  }
};

// Mute / Unmute
muteBtn.onclick = () => {
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔇" : "🔈";
};


