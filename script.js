// Teks untuk Maera. Muat file ini SETELAH script.js
$('#nm').textContent = 'Maera';

// Slide 2
$('.paper h2').textContent = 'Wishes from me';
PG.splice(0, PG.length,
  "Happy birthday, Maera. Today is all about you, and I hope you know how special you are. I'm so grateful that life brought me to someone like you. You make ordinary days feel a little warmer, and I'm lucky to have you in mine. I hope today treats you as gently and beautifully as you deserve.",
  "I hope you never forget how loved you are. I hope you always find reasons to smile, even on days when things don't go as planned. You deserve happiness that feels genuine, love that feels safe, and all the little things that make your heart feel full. Please never doubt how precious you are.",
  "I hope we get to share many more birthdays together. More memories to make, more silly conversations, more late-night talks, and more little moments that we'll look back on someday. I want to keep learning about you, growing with you, and loving every version of you along the way.",
  "I don't know exactly what the future holds, but I know I'd love to be part of it with you. I'll keep choosing you, appreciating you, and finding new reasons to fall in love with you. May this new chapter bring you endless happiness and beautiful things. Happy birthday once again, my love. I love you, always."
);
showPg = function () {
  const t = $('#tw');
  t.innerHTML = PG[pg].split(' ').map((w, i) => `<span style="animation-delay:${i * .04 + .3}s">${w}</span> `).join('');
  t.scrollTop = 0;
  $('#tn').textContent = pg < PG.length - 1 ? 'ketuk untuk lanjut ›' : 'hadiah berikutnya ♡';
};

// Slide 5 (kartu ke-4 tetap)
[['Free kiss', 'redeem anytime, no questions'],
 ['Movie date', 'Your choice, my company'],
 ['All my time, yours', 'Whenever you need me, I’m here']
].forEach(([judul, ket], i) => {
  const bk = document.querySelectorAll('.bk')[i];
  bk.firstChild.textContent = judul;
  bk.querySelector('small').textContent = ket;
});

// Slide 6
$('#fin h2').textContent = 'One last thing..';
$('.final').textContent = 'Happy Birthday, Maera. Thank you for existing, for being you, and for making my world a little more beautiful just by being in it. ♡';
const PESAN = "I hope you never forget how much of a beautiful thing it is to exist as yourself. May you never run out of reasons to smile, dreams to chase, or little things to look forward to. Be gentle with yourself, especially on the days when life feels a little heavier. There's so much more waiting for you, and I hope you get to experience every bit of it.";
reveal = function () {
  $('#fin').classList.add('show');
  $('#fin').scrollTop = 0;
  const ws = PESAN.split(' ');
  $('#ft').innerHTML = ws.map((w, i) => `<span style="animation-delay:${i * .06 + .4}s">${w}</span> `).join('');
  setTimeout(() => {
    $('.final').classList.add('in');
    burst(innerWidth / 2, innerHeight * .6, 140);
    vib([30, 40, 30]);
  }, ws.length * 60 + 1200);
};

// Biar teks panjang tetap muat di HP (bisa di-scroll)
document.head.insertAdjacentHTML('beforeend', `<style>
.tw{font-size:clamp(19px,4.8vw,23px);line-height:32px;max-height:min(352px,40vh);overflow-y:auto}
.fin.show{max-height:100%;overflow-y:auto}
.fin>*{flex-shrink:0}
.fw{font-size:clamp(15px,2vw,19px)}
.final{font-size:clamp(17px,2.8vw,26px)}
</style>`);
