const canvas = document.getElementById('starCanvas');
let updateStarAnimation = () => {};
if (canvas) {
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];
  let starAnimationFrame = null;
  const starCount = window.matchMedia('(max-width: 600px)').matches ? 70 : 150;
  const albumPage = document.getElementById('page5');
  const ninjaPage = document.getElementById('page3');
  const lastLetterPage = document.getElementById('page6');
  const birthdayEnvelope = document.getElementById('amplopUcapan');
  const finalPhotoPage = document.getElementById('page7');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const starColors = ['#ffffff', '#93c5fd', '#c4b5fd', '#e0e7ff'];
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.8 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      color: starColors[Math.floor(Math.random() * starColors.length)]
    });
  }

  function createShootingStar() {
    if (document.hidden || canvas.style.display === 'none' || shootingStars.length > 2) return;
    const angle = Math.PI / 4;
    const speed = Math.random() * 6 + 8;

    shootingStars.push({
      x: Math.random() * (canvas.width * 0.8),
      y: Math.random() * (canvas.height * 0.3),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: Math.random() * 100 + 60,
      alpha: 1
    });
  }
  setInterval(createShootingStar, 3000);

  function starsShouldBeHidden() {
    return (albumPage && !albumPage.classList.contains('hidden')) ||
      (ninjaPage && !ninjaPage.classList.contains('hidden')) ||
      (lastLetterPage && !lastLetterPage.classList.contains('hidden')) ||
      (finalPhotoPage && !finalPhotoPage.classList.contains('hidden')) ||
      (birthdayEnvelope && birthdayEnvelope.classList.contains('open'));
  }

  function animateStars() {
    starAnimationFrame = null;
    if (starsShouldBeHidden()) {
      canvas.style.display = 'none';
      return;
    }
    canvas.style.display = 'block';

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.alpha += star.speed;
      if (star.alpha > 1 || star.alpha < 0.15) {
        star.speed = -star.speed;
      }
      ctx.globalAlpha = Math.max(0.15, Math.min(1, star.alpha));
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      const tailX = s.x - (s.vx / 10) * s.length;
      const tailY = s.y - (s.vy / 10) * s.length;

      ctx.globalAlpha = s.alpha;

      const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.4, '#c4b5fd');
      grad.addColorStop(1, 'transparent');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
      ctx.fill();

      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= 0.015;

      if (s.alpha <= 0 || s.x > canvas.width || s.y > canvas.height) {
        shootingStars.splice(i, 1);
      }
    }
    ctx.globalAlpha = 1;

    starAnimationFrame = requestAnimationFrame(animateStars);
  }

  updateStarAnimation = function () {
    if (starsShouldBeHidden()) {
      canvas.style.display = 'none';
      shootingStars = [];
      if (starAnimationFrame !== null) {
        cancelAnimationFrame(starAnimationFrame);
        starAnimationFrame = null;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    if (starAnimationFrame === null) {
      starAnimationFrame = requestAnimationFrame(animateStars);
    }
  };
  updateStarAnimation();
}

const NAMA_BENAR = "miranda da costa";
const SANDI_BENAR = "16122007";
const TARGET_SKOR_NINJA = 19;
const BATAS_OBJEK_NINJA = 3;
const PELUANG_JEBAKAN_BERPASANGAN = 0.2;
const PELUANG_JEBAKAN_PER_GELOMBANG = 0.3;

// Edit judulLagu, subJudul, judulPuisi, dan puisi per foto; pengunjung hanya dapat membacanya.
const DATA_SLIDE = [
  { foto: "foto1.jpg",  lagu: "Lagu1.mp3",  judulLagu: "Isn't She Lovely", subJudul: "Stevie Wonder", judulPuisi: "from: xiapakamu", puisi: "Happy birtday sweetheart,\nWishing you all the happiness in the world.\nHope you find what you are looking for,\nand hope you live with no regrets. I guess everything happens for a reason.\nGod bless you always. Live, love, and laugh, honey! " },
  { foto: "foto2.jpg",  lagu: "Lagu2.mp3",  judulLagu: "Perfect", subJudul: "Ed Sheeran", judulPuisi: "from: nonchalant man", puisi: "Happy birtday My ladyy,\nMay your special day be blessed with endless joy, grace, and every wish your noble heart desires.\nLong may you reign in happiness, my queen." },
  { foto: "foto3.jpg",  lagu: "Lagu3.mp3",  judulLagu: "Pasilyo", subJudul: "SunKissed Lola", judulPuisi: "from: Kk sepupunya Claudia yang tinggal di bungawaru", puisi: "Happy 19th to this lovely girl" },
  { foto: "foto4.jpg",  lagu: "Lagu4.mp3",  judulLagu: "Best Part", subJudul: "Daniel Caesar", judulPuisi: "from: kembarannya k3by", puisi: "HBD lovee,\nkeep smiling, keep nonchalant, and\nlive the life the way you want, honey" },
  { foto: "foto5.jpg",  lagu: "Lagu5.mp3",  judulLagu: "My Love Mine All Mine", subJudul: "Mitski", judulPuisi: "from: kk nong yang tinggal di bungawaru pojok, rumah warna hijau, pohon mangga depan", puisi: "selamat ulang tahun kk Nona\njangan lupa tiup lilin ee\nte dari tadi beta su maleleh duluan\nlihat kk nona pung senyum maniss nii" },
  { foto: "foto6.jpg",  lagu: "Lagu6.mp3",  judulLagu: "Blue", subJudul: "Yung kai", judulPuisi: "from: Ama Sabu, marga Tige", puisi: "selamat ulang tahun inaa sayangg\nmaaf ee belum ada kado nih\n Semoga selalu happy birthday" },
  { foto: "foto7.jpg",  lagu: "Lagu7.mp3",  judulLagu: "Snooze", subJudul: "SZA", judulPuisi: "from: kk nong yang lahir dahulu 29 november 2007", puisi: "HBD sayangg, saya ju HBD nihh (Hari-hari Butuh Duit)" },
  { foto: "foto8.jpg",  lagu: "Lagu8.mp3",  judulLagu: "Sure Thing", subJudul: "Miguel", judulPuisi: "from: sepupunya Justin Bieber", puisi: "Happy Birtday My love, i talk to jesus about you\n you're special to me in every way\nthankyou for being who you are. " },
  { foto: "foto9.jpg",  lagu: "Lagu9.mp3",  judulLagu: "Roses & Sunflowers", subJudul: "Timmy Albert", judulPuisi: "from: nong samuel (nama tengah)", puisi: "HBD kk nona, aku lihat lihat muka kamu\nantagonis banget ya\n(antara gorgeous dan manis)" },
  { foto: "foto10.jpg", lagu: "Lagu10.mp3", judulLagu: "Photograph", subJudul: "Ed Sheeran", judulPuisi: "from: Cowo infor kelas 1, Telkom surabaya, Nim: 00090", puisi: "izin save fotonya yah kak, soalnya disuruh dosen ngumpulin hal hal indah" },
  { foto: "foto11.jpg", lagu: "Lagu11.mp3", judulLagu: "To the Bone", subJudul: "Pamungkas", judulPuisi: "from: Abby punya kk laki laki pertama", puisi: "HBD mirann sayangg, sehat selaluu, jaga kesehatan eee, God bless you my love\nsu 19 tahun ooo, su bukan adi adi dong laii\nbegitu koo tanta mirannnnnnn" },
  { foto: "foto12.jpg", lagu: "Lagu12.mp3", judulLagu: "Thinking Out Loud", subJudul: "Ed Sheeran", judulPuisi: "from: Grimmy", puisi: "Ini kameranya salah angle\natau kamunya yang looks like an angel?\nehh tasalah...." },
];


let indexSekarang = 0;
let skorGame = 0;
const audioPlayer = document.getElementById('bgMusic');
const progressBar = document.getElementById('progressBar');

function pindahHalaman(dari, ke) {
  const halamanSekarang = document.getElementById(dari);
  const halamanTujuan = document.getElementById(ke);
  if (!halamanTujuan) return;
  if (halamanSekarang) halamanSekarang.classList.add('hidden');
  halamanTujuan.classList.remove('hidden');
  updateStarAnimation();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cekLogin() {
  const nama = document.getElementById('namaInput').value.trim().toLowerCase().replace(/\s+/g, ' ');
  const sandi = document.getElementById('sandiInput').value.trim();
  const error = document.getElementById('error1');
  if (nama === NAMA_BENAR && sandi === SANDI_BENAR) {
    error.style.display = 'none';
    pindahHalaman('page1', 'page2');
  } else {
    error.style.display = 'block';
  }
}

function cekUmur() {
  const umur = document.getElementById('umurInput').value.trim();
  const error = document.getElementById('error2');

  if (Number(umur) === 19) {
    error.style.display = 'none';
    document.getElementById('subJudulUmur').innerText = "Celebrating " + umur + " Years of You 🥳";
    pindahHalaman('page2', 'pageLevel1');
  } else {
    error.style.display = 'block';
  }
}

// --- GAME FRUIT NINJA: POTONG WAJAH GRIMMY ---
const grimmyImg = new Image();
grimmyImg.src = "wajah.jpg";

let ninjaRunning = false;
let ninjaAnimId = null;
let ninjaFinishTimeout = null;
let grimmyTargets = [];
let cryingTraps = [];
let grimmyHalves = [];
let cryingTrapHalves = [];
let slashParticles = [];
let bladeTrail = [];
let isSwiping = false;
let lastSwipePos = null;
let lastSpawnTime = 0;
let ninjaFinishPending = false;

function mulaiNinjaGame() {
  hentikanNinjaGame();
  skorGame = 0;
  document.getElementById('skorText').innerText = "0";
  grimmyTargets = [];
  cryingTraps = [];
  grimmyHalves = [];
  cryingTrapHalves = [];
  slashParticles = [];
  bladeTrail = [];
  ninjaFinishPending = false;
  ninjaRunning = true;

  pindahHalaman('pageLevel1', 'page3');

  const nCanvas = document.getElementById('ninjaCanvas');
  if (nCanvas) {
    // Langsung lempar wajah pertama seketika saat tombol diklik
    lemparGrimmy(nCanvas.width, nCanvas.height);
  }

  lastSpawnTime = performance.now();
  ninjaAnimId = requestAnimationFrame(loopNinjaGame);
}

function hentikanNinjaGame() {
  ninjaRunning = false;
  if (ninjaAnimId !== null) {
    cancelAnimationFrame(ninjaAnimId);
    ninjaAnimId = null;
  }
  if (ninjaFinishTimeout !== null) {
    clearTimeout(ninjaFinishTimeout);
    ninjaFinishTimeout = null;
  }
  ninjaFinishPending = false;
}

function lewatiNinjaGame(halamanSaatIni) {
  hentikanNinjaGame();
  pindahHalaman(halamanSaatIni, 'pageMath');
}

function lemparGrimmy(canvasW, canvasH) {
  const radius = 34;
  const startX = Math.random() * (canvasW - 140) + 70;
  const vx = (canvasW / 2 - startX) * 0.025;
  const vy = -(Math.random() * 2 + 10.5);

  grimmyTargets.push({
    x: startX,
    y: canvasH - 10,
    vx: vx,
    vy: vy,
    radius: radius,
    angle: 0,
    vAngle: (Math.random() - 0.5) * 0.08
  });
}

function lemparJebakan(canvasW, canvasH) {
  const radius = 32;
  const startX = Math.random() * (canvasW - 140) + 70;

  cryingTraps.push({
    x: startX,
    y: canvasH - 10,
    vx: (canvasW / 2 - startX) * 0.025,
    vy: -(Math.random() * 2 + 10.5),
    radius
  });
}


function buatEfekBelah(target) {
  // Buat 2 belahan wajah (kiri & kanan) yang terpisah jatuh
  grimmyHalves.push(
    { x: target.x, y: target.y, vx: target.vx - 2.5, vy: target.vy - 1, radius: target.radius, angle: target.angle, vAngle: -0.08, side: 'left', alpha: 1 },
    { x: target.x, y: target.y, vx: target.vx + 2.5, vy: target.vy - 1, radius: target.radius, angle: target.angle, vAngle: 0.08, side: 'right', alpha: 1 }
  );

  // Cipratan cahaya biru & ungu neon
  const colors = ['#38bdf8', '#a855f7', '#e879f9', '#ffffff'];
  for (let i = 0; i < 10; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = Math.random() * 5 + 2;
    slashParticles.push({
      x: target.x,
      y: target.y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
}

function buatEfekJebakanTerbelah(trap) {
  cryingTrapHalves.push(
    { ...trap, vx: trap.vx - 2.5, vy: trap.vy - 1, angle: 0, vAngle: -0.08, side: 'left', alpha: 1 },
    { ...trap, vx: trap.vx + 2.5, vy: trap.vy - 1, angle: 0, vAngle: 0.08, side: 'right', alpha: 1 }
  );

  const colors = ['#38bdf8', '#a855f7', '#e879f9', '#ffffff'];
  for (let i = 0; i < 6; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1.5;
    slashParticles.push({
      x: trap.x,
      y: trap.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() * 3 + 1.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
}

function gambarEmojiTerbelah(ctx, half) {
  ctx.save();
  ctx.translate(half.x, half.y);
  ctx.rotate(half.angle);
  ctx.globalAlpha = Math.max(0, half.alpha);
  ctx.beginPath();
  ctx.rect(half.side === 'left' ? -24 : 0, -28, 24, 56);
  ctx.clip();
  ctx.font = '48px "Segoe UI Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('😭', 0, 0);
  ctx.restore();
}

function gambarWajahBulat(ctx, obj, clipSide) {
  ctx.save();
  ctx.translate(obj.x, obj.y);
  ctx.rotate(obj.angle);
  if (obj.alpha !== undefined) ctx.globalAlpha = Math.max(0, obj.alpha);

  ctx.beginPath();
  if (clipSide === 'left') {
    ctx.arc(0, 0, obj.radius, Math.PI * 0.5, Math.PI * 1.5);
  } else if (clipSide === 'right') {
    ctx.arc(0, 0, obj.radius, -Math.PI * 0.5, Math.PI * 0.5);
  } else {
    ctx.arc(0, 0, obj.radius, 0, Math.PI * 2);
  }
  ctx.closePath();
  ctx.clip();

  if (grimmyImg.complete && grimmyImg.naturalWidth > 0) {
    ctx.drawImage(grimmyImg, -obj.radius, -obj.radius, obj.radius * 2, obj.radius * 2);
  } else {
    ctx.fillStyle = '#8b5cf6';
    ctx.fillRect(-obj.radius, -obj.radius, obj.radius * 2, obj.radius * 2);
  }

  // Bingkai lingkaran neon
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();
  ctx.restore();
}

function loopNinjaGame(timestamp) {
  if (!ninjaRunning) return;
  const nCanvas = document.getElementById('ninjaCanvas');
  if (!nCanvas) return;
  const nCtx = nCanvas.getContext('2d');
  const gravity = 0.26;

  nCtx.clearRect(0, 0, nCanvas.width, nCanvas.height);

  if (skorGame < TARGET_SKOR_NINJA &&
      !ninjaFinishPending &&
      grimmyTargets.length + cryingTraps.length < BATAS_OBJEK_NINJA &&
      timestamp - lastSpawnTime > 1200) {
    const jumlahObjekAktif = grimmyTargets.length + cryingTraps.length;
    const hasilSpawn = Math.random();

    if (hasilSpawn < PELUANG_JEBAKAN_BERPASANGAN &&
        jumlahObjekAktif + 2 <= BATAS_OBJEK_NINJA) {
      lemparGrimmy(nCanvas.width, nCanvas.height);
      lemparJebakan(nCanvas.width, nCanvas.height);
    } else if (hasilSpawn < PELUANG_JEBAKAN_PER_GELOMBANG) {
      lemparJebakan(nCanvas.width, nCanvas.height);
    } else {
      lemparGrimmy(nCanvas.width, nCanvas.height);
    }
    lastSpawnTime = timestamp;
  }

  // Update dan gambar wajah yang melambung.
  for (let i = grimmyTargets.length - 1; i >= 0; i--) {
    const t = grimmyTargets[i];
    t.x += t.vx;
    t.y += t.vy;
    t.vy += gravity;
    t.angle += t.vAngle;

    gambarWajahBulat(nCtx, t, 'full');

    // Hapus jika jatuh melewati batas bawah layar
    if (t.y > nCanvas.height + 50 && t.vy > 0) {
      grimmyTargets.splice(i, 1);
    }
  }

  // Update dan gambar jebakan emoji menangis.
  for (let i = cryingTraps.length - 1; i >= 0; i--) {
    const trap = cryingTraps[i];
    trap.x += trap.vx;
    trap.y += trap.vy;
    trap.vy += gravity;

    nCtx.save();
    nCtx.font = '48px "Segoe UI Emoji", sans-serif';
    nCtx.textAlign = 'center';
    nCtx.textBaseline = 'middle';
    nCtx.fillText('😭', trap.x, trap.y);
    nCtx.restore();

    if (trap.y > nCanvas.height + 50 && trap.vy > 0) {
      cryingTraps.splice(i, 1);
    }
  }

  for (let i = cryingTrapHalves.length - 1; i >= 0; i--) {
    const half = cryingTrapHalves[i];
    half.x += half.vx;
    half.y += half.vy;
    half.vy += gravity;
    half.angle += half.vAngle;
    half.alpha -= 0.025;

    gambarEmojiTerbelah(nCtx, half);

    if (half.alpha <= 0 || half.y > nCanvas.height + 50) {
      cryingTrapHalves.splice(i, 1);
    }
  }

  // Update dan gambar belahan wajah yang terpotong.
  for (let i = grimmyHalves.length - 1; i >= 0; i--) {
    const h = grimmyHalves[i];
    h.x += h.vx;
    h.y += h.vy;
    h.vy += gravity;
    h.angle += h.vAngle;
    h.alpha -= 0.025;

    gambarWajahBulat(nCtx, h, h.side);

    if (h.alpha <= 0) {
      grimmyHalves.splice(i, 1);
    }
  }

  // 3. Update & Gambar Cipratan Neon
  for (let i = slashParticles.length - 1; i >= 0; i--) {
    const p = slashParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.alpha -= 0.03;

    nCtx.save();
    nCtx.globalAlpha = Math.max(0, p.alpha);
    nCtx.fillStyle = p.color;
    nCtx.beginPath();
    nCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    nCtx.fill();
    nCtx.restore();

    if (p.alpha <= 0) {
      slashParticles.splice(i, 1);
    }
  }

  // 4. Gambar Jejak Kilatan Pedang Ninja
  if (bladeTrail.length > 1) {
    nCtx.save();
    for (let i = 1; i < bladeTrail.length; i++) {
      const pt1 = bladeTrail[i - 1];
      const pt2 = bladeTrail[i];
      nCtx.beginPath();
      nCtx.moveTo(pt1.x, pt1.y);
      nCtx.lineTo(pt2.x, pt2.y);
      nCtx.strokeStyle = `rgba(196, 181, 253, ${pt2.life})`;
      nCtx.lineWidth = pt2.life * 8;
      nCtx.lineCap = 'round';
      nCtx.stroke();
    }
    nCtx.restore();
  }

  // Kurangi umur jejak pedang agar memudar halus
  for (let i = bladeTrail.length - 1; i >= 0; i--) {
    bladeTrail[i].life -= 0.08;
    if (bladeTrail[i].life <= 0) {
      bladeTrail.splice(i, 1);
    }
  }

  ninjaAnimId = requestAnimationFrame(loopNinjaGame);
}

function getNinjaCoords(e, nCanvas) {
  const rect = nCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (nCanvas.width / rect.width),
    y: (clientY - rect.top) * (nCanvas.height / rect.height)
  };
}

function jarakKeLintasan(pos, start, end) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const panjangKuadrat = dx * dx + dy * dy;
  const t = panjangKuadrat === 0
    ? 0
    : Math.max(0, Math.min(1, ((pos.x - start.x) * dx + (pos.y - start.y) * dy) / panjangKuadrat));
  return Math.hypot(pos.x - (start.x + t * dx), pos.y - (start.y + t * dy));
}

function cekTebasanPedang(start, end) {
  if (!ninjaRunning || ninjaFinishPending || skorGame >= TARGET_SKOR_NINJA) return;

  for (let i = grimmyTargets.length - 1; i >= 0; i--) {
    const t = grimmyTargets[i];
    const jarak = jarakKeLintasan(t, start, end);

    if (jarak <= t.radius + 8) {
      // Wajah terpotong!
      buatEfekBelah(t);
      grimmyTargets.splice(i, 1);

      perbaruiSkorNinja(1);
      if (ninjaFinishPending) return;
    }
  }

  for (let i = cryingTraps.length - 1; i >= 0; i--) {
    const trap = cryingTraps[i];
    if (jarakKeLintasan(trap, start, end) <= trap.radius + 8) {
      buatEfekJebakanTerbelah(trap);
      cryingTraps.splice(i, 1);
      perbaruiSkorNinja(-2);
    }
  }
}

function perbaruiSkorNinja(perubahan) {
  skorGame = Math.max(0, skorGame + perubahan);
  document.getElementById('skorText').innerText = skorGame;

  if (skorGame >= TARGET_SKOR_NINJA && !ninjaFinishPending) {
    ninjaFinishPending = true;
    ninjaFinishTimeout = setTimeout(() => {
      ninjaFinishTimeout = null;
      hentikanNinjaGame();
      pindahHalaman('page3', 'pageMath');
    }, 650);
  }
}

const nCanvasEl = document.getElementById('ninjaCanvas');
if (nCanvasEl) {
  const startSwipe = (e) => {
    e.preventDefault();
    isSwiping = true;
    const pos = getNinjaCoords(e, nCanvasEl);
    lastSwipePos = pos;
    bladeTrail.push({ x: pos.x, y: pos.y, life: 1 });
    if (bladeTrail.length > 20) bladeTrail.shift();
    cekTebasanPedang(pos, pos);
  };

  const moveSwipe = (e) => {
    if (!isSwiping) return;
    e.preventDefault();
    const pos = getNinjaCoords(e, nCanvasEl);
    bladeTrail.push({ x: pos.x, y: pos.y, life: 1 });
    if (bladeTrail.length > 20) bladeTrail.shift();
    cekTebasanPedang(lastSwipePos || pos, pos);
    lastSwipePos = pos;
  };

  const endSwipe = () => {
    isSwiping = false;
    lastSwipePos = null;
  };

  nCanvasEl.addEventListener('mousedown', startSwipe);
  nCanvasEl.addEventListener('mousemove', moveSwipe);
  window.addEventListener('mouseup', endSwipe);

  nCanvasEl.addEventListener('touchstart', startSwipe, { passive: false });
  nCanvasEl.addEventListener('touchmove', moveSwipe, { passive: false });
  window.addEventListener('touchend', endSwipe);
}

function cekMatematika() {
  const jawaban = Number(document.getElementById('mathInput').value.trim());
  const error = document.getElementById('errorMath');

  if (jawaban === 35) {
    error.style.display = 'none';
    pindahHalaman('pageMath', 'pageLevel2');
  } else {
    error.style.display = 'block';
  }
}

function buatGrid2x10() {
  const container = document.getElementById('grid2x10Container');
  if (!container) return;
  container.innerHTML = '';

  DATA_SLIDE.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'grid-item';
    div.innerHTML = `
      <img src="${item.foto}" alt="Foto ${index + 1}">
      <div class="grid-item-overlay">
        <span>#${index + 1} ${item.judulLagu}</span>
        <span>▶️</span>
      </div>
    `;
    div.onclick = () => bukaPemutarSpotify(index);
    container.appendChild(div);
  });
}

function bukaPemutarSpotify(index) {
  indexSekarang = index;
  const item = DATA_SLIDE[index];

  document.getElementById('gridView').classList.add('hidden');
  document.getElementById('spotifyPlayerView').classList.remove('hidden');
  document.getElementById('spotifyFlipCard').classList.remove('flipped');

  document.getElementById('playerTrackNum').innerText = `TRACK ${index + 1} / ${DATA_SLIDE.length}`;

  const spImg = document.getElementById('spImg');
  const flipCard = document.getElementById('spotifyFlipCard');

  spImg.onload = function () {
    if (this.naturalWidth && this.naturalHeight) {
      const cardWidth = flipCard.clientWidth || 340;
      const ratio = this.naturalHeight / this.naturalWidth;
      const newHeight = Math.min(460, Math.max(240, Math.round(cardWidth * ratio)));
      flipCard.style.height = newHeight + 'px';
    }
  };
  spImg.src = item.foto;

  document.getElementById('spPoemBadge').innerText = item.judulPuisi;
  document.getElementById('spPoemText').innerText = item.puisi || "Belum ada puisi untuk foto ini.";
  document.getElementById('songTitle').innerText = item.judulLagu;
  document.getElementById('spSubtitle').innerText = item.subJudul;

  progressBar.value = 0;
  document.getElementById('currentTime').innerText = "0:00";
  document.getElementById('totalDuration').innerText = "0:00";

  const disc = document.getElementById('vinylDisc');
  audioPlayer.src = item.lagu;
  audioPlayer.play().then(() => {
    document.getElementById('toggleAudioBtn').innerText = "⏸️";
    if (disc) disc.classList.add('playing');
  }).catch((error) => {
    document.getElementById('toggleAudioBtn').innerText = "▶️";
    if (disc) disc.classList.remove('playing');
    console.error('Tidak dapat memutar lagu album:', error);
  });

  document.getElementById('prevBtn').disabled = (index === 0);
  document.getElementById('nextBtn').disabled = (index === DATA_SLIDE.length - 1);
}

function geserDurasi() {
  if (audioPlayer && audioPlayer.duration) {
    audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
  }
}

function toggleMusik() {
  const btn = document.getElementById('toggleAudioBtn');
  const disc = document.getElementById('vinylDisc');
  if (!audioPlayer.src) return;

  if (audioPlayer.paused) {
    audioPlayer.play().then(() => {
      btn.innerText = "⏸️";
      if (disc) disc.classList.add('playing');
    }).catch((error) => {
      btn.innerText = "▶️";
      if (disc) disc.classList.remove('playing');
      console.error('Tidak dapat melanjutkan lagu album:', error);
    });
  } else {
    audioPlayer.pause();
    btn.innerText = "▶️";
    if (disc) disc.classList.remove('playing');
  }
}

function kembaliKeGrid() {
  const gridView = document.getElementById('gridView');
  const playerView = document.getElementById('spotifyPlayerView');
  if (playerView) playerView.classList.add('hidden');
  if (gridView) gridView.classList.remove('hidden');
  if (audioPlayer) audioPlayer.pause();

  const disc = document.getElementById('vinylDisc');
  const toggleBtn = document.getElementById('toggleAudioBtn');
  if (disc) disc.classList.remove('playing');
  if (toggleBtn) toggleBtn.innerText = "▶️";
}

function balikFotoSpotify() {
  const card = document.getElementById('spotifyFlipCard');
  if (card) card.classList.toggle('flipped');
}

function gantiLaguSpotify(selisih) {
  if (!DATA_SLIDE.length) return;
  const indexBaru = Math.max(0, Math.min(DATA_SLIDE.length - 1, indexSekarang + selisih));
  if (indexBaru !== indexSekarang) bukaPemutarSpotify(indexBaru);
}

if (audioPlayer) {
  audioPlayer.addEventListener('timeupdate', function () {
    if (!audioPlayer.duration) return;
    if (progressBar) progressBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    const currentTime = document.getElementById('currentTime');
    if (currentTime) currentTime.innerText = formatDurasi(audioPlayer.currentTime);
  });

  audioPlayer.addEventListener('loadedmetadata', function () {
    const totalDuration = document.getElementById('totalDuration');
    if (totalDuration) totalDuration.innerText = formatDurasi(audioPlayer.duration);
  });

  audioPlayer.addEventListener('ended', function () {
    const toggleBtn = document.getElementById('toggleAudioBtn');
    const disc = document.getElementById('vinylDisc');
    if (toggleBtn) toggleBtn.innerText = "▶️";
    if (disc) disc.classList.remove('playing');
  });
}

function formatDurasi(detik) {
  if (!Number.isFinite(detik)) return "0:00";
  const menit = Math.floor(detik / 60);
  const sisaDetik = Math.floor(detik % 60);
  return `${menit}:${String(sisaDetik).padStart(2, '0')}`;
}


function tampilkanGaleri() {
  const namaAsli = document.getElementById('namaInput').value.trim();
  document.getElementById('judulUcapan').innerText = "Happy Birthday, " + namaAsli + "!";
  buatGrid2x10();
  kembaliKeGrid();
  pindahHalaman('pageBirthdayLetter', 'page5');
}

const instruksiAwalSuratUcapan = document.getElementById('instruksiSuratUcapan').innerText;

function tampilkanSuratUcapan(halamanSebelumnya = 'pageCongrats') {
  const envelope = document.getElementById('amplopUcapan');
  const instruction = document.getElementById('instruksiSuratUcapan');
  const finishButton = document.getElementById('btnSelesaiUcapan');
  const continueButton = document.getElementById('btnLanjutAlbum');

  envelope.classList.remove('open');
  instruction.innerText = instruksiAwalSuratUcapan;
  finishButton.classList.add('hidden');
  continueButton.classList.add('hidden');
  pindahHalaman(halamanSebelumnya, 'pageBirthdayLetter');
}

function bukaSuratUcapan() {
  const envelope = document.getElementById('amplopUcapan');
  if (envelope.classList.contains('open')) return;

  const letter = envelope.querySelector('.birthday-letter-paper');
  const letterBounds = letter.getBoundingClientRect();
  envelope.style.setProperty('--birthday-letter-start-top', `${letterBounds.top}px`);
  envelope.style.setProperty('--birthday-letter-start-left', `${letterBounds.left}px`);
  envelope.style.setProperty('--birthday-letter-start-width', `${letterBounds.width}px`);
  envelope.style.setProperty('--birthday-letter-start-height', `${letterBounds.height}px`);
  envelope.classList.add('open');
  updateStarAnimation();
  const instruction = document.getElementById('instruksiSuratUcapan');
  const finishButton = document.getElementById('btnSelesaiUcapan');

  instruction.innerText = "Surat sedang dibuka. Tunggu sebentar sebelum melanjutkan.";
  setTimeout(() => {
    if (envelope.classList.contains('open')) {
      instruction.innerText = "Surat sudah terbuka. Tekan Selesai untuk lanjut ke album.";
      finishButton.classList.remove('hidden');
    }
  }, 1500);
}

function selesaiBukaSurat() {
  const envelope = document.getElementById('amplopUcapan');
  const instruction = document.getElementById('instruksiSuratUcapan');
  const finishButton = document.getElementById('btnSelesaiUcapan');
  const continueButton = document.getElementById('btnLanjutAlbum');

  envelope.classList.remove('open');
  updateStarAnimation();
  instruction.innerText = "Surat ucapan selesai dibuka. Lanjutkan ke album jika sudah siap.";
  finishButton.classList.add('hidden');
  continueButton.classList.remove('hidden');
}

function masukKeAlbum() {
  tampilkanGaleri();
}

function keHalamanSurat() {
  audioPlayer.pause();
  pindahHalaman('page5', 'page6');
}

function bukaSurat() {
  const amplop = document.getElementById('amplop');
  const musikSurat = document.getElementById('letterMusic');
  amplop.classList.toggle('open');

  if (amplop.classList.contains('open')) {
    if (musikSurat) {
      musikSurat.play().catch((error) => {
        console.error('Tidak dapat memutar lagu surat:', error);
      });
    }
  } else {
    if (musikSurat) {
      musikSurat.pause();
    }
  }
}

function kembaliDariSurat() {
  const musikSurat = document.getElementById('letterMusic');
  if (musikSurat) {
    musikSurat.pause();
    musikSurat.currentTime = 0;
  }
  pindahHalaman('page6', 'page5');
}

let revealTimeout;

function tampilkanFotoTerakhir() {
  const foto = document.getElementById('fotoTerakhir');
  const tombol = document.getElementById('btnUngkapFoto');
  const musik = document.getElementById('lastRevealMusic');
  clearTimeout(revealTimeout);
  musik.pause();
  musik.currentTime = 0;

  foto.classList.remove('revealed');
  tombol.disabled = false;
  tombol.innerText = 'Buka Foto 💌';
  pindahHalaman('page6', 'page7');
}

function putarLaguFotoTerakhir() {
  const musik = document.getElementById('lastRevealMusic');
  const tombol = document.getElementById('btnUngkapFoto');

  musik.play().then(() => {
    tombol.disabled = true;
    tombol.innerText = 'Foto sudah terlihat 💖';
  }).catch((error) => {
    console.error('Lagu LAST.mp3 tidak dapat diputar:', error);
    tombol.disabled = false;
    tombol.innerText = 'Ketuk untuk memutar lagu 🎵';
  });
}

function ungkapFotoTerakhir() {
  const foto = document.getElementById('fotoTerakhir');
  const tombol = document.getElementById('btnUngkapFoto');

  if (foto.classList.contains('revealed')) {
    putarLaguFotoTerakhir();
    return;
  }

  foto.classList.add('revealed');
  tombol.disabled = true;
  tombol.innerText = 'Fotonya sedang muncul...';
  revealTimeout = setTimeout(() => {
    putarLaguFotoTerakhir();
  }, 3000);
}

function kembaliDariFotoTerakhir() {
  clearTimeout(revealTimeout);
  const musik = document.getElementById('lastRevealMusic');
  musik.pause();
  musik.currentTime = 0;
  pindahHalaman('page7', 'page6');
}

const olNodes = [
  { x: 150, y: 45 },  // 0: Puncak Atap
  { x: 65,  y: 120 }, // 1: Kiri Atas
  { x: 235, y: 120 }, // 2: Kanan Atas
  { x: 65,  y: 235 }, // 3: Kiri Bawah
  { x: 235, y: 235 }  // 4: Kanan Bawah
];

const olEdges = [
  { a: 0, b: 1 },
  { a: 0, b: 2 },
  { a: 1, b: 2 },
  { a: 1, b: 3 },
  { a: 1, b: 4 },
  { a: 2, b: 3 },
  { a: 3, b: 4 }
];

let visitedEdges = [];
let currentNode = null;
let isDrawingOL = false;
let pointerPos = { x: 0, y: 0 };
let olCompleted = false;
let oneLineFinishTimeout = null;

function mulaiOneLine() {
  pindahHalaman('pageLevel2', 'pageOneLine');
  resetOneLine();
}

function resetOneLine() {
  clearTimeout(oneLineFinishTimeout);
  oneLineFinishTimeout = null;
  visitedEdges = [];
  currentNode = null;
  isDrawingOL = false;
  olCompleted = false;
  const statusEl = document.getElementById('oneLineStatus');
  if (statusEl) {
    statusEl.innerText = "Tarik garis dari titik kiri bawah atau kanan atas!";
    statusEl.style.color = "#c4b5fd";
  }
  drawOneLine();
}

function lewatiOneLine() {
  clearTimeout(oneLineFinishTimeout);
  oneLineFinishTimeout = null;
  pindahHalaman('pageOneLine', 'pageLevel3');
}

function getEdgeIndex(u, v) {
  return olEdges.findIndex(e => (e.a === u && e.b === v) || (e.a === v && e.b === u));
}

function drawOneLine() {
  const olCanvas = document.getElementById('oneLineCanvas');
  if (!olCanvas) return;
  const olCtx = olCanvas.getContext('2d');
  olCtx.clearRect(0, 0, olCanvas.width, olCanvas.height);

  olEdges.forEach((edge, idx) => {
    const n1 = olNodes[edge.a];
    const n2 = olNodes[edge.b];
    const isDone = visitedEdges.includes(idx);

    olCtx.beginPath();
    olCtx.moveTo(n1.x, n1.y);
    olCtx.lineTo(n2.x, n2.y);
    olCtx.lineWidth = isDone ? 6 : 4;
    olCtx.lineCap = 'round';
    olCtx.strokeStyle = isDone ? '#a855f7' : 'rgba(148, 163, 184, 0.35)';
    olCtx.stroke();
  });

  if (isDrawingOL && currentNode !== null && !olCompleted) {
    const startN = olNodes[currentNode];
    olCtx.beginPath();
    olCtx.moveTo(startN.x, startN.y);
    olCtx.lineTo(pointerPos.x, pointerPos.y);
    olCtx.lineWidth = 4;
    olCtx.setLineDash([6, 6]);
    olCtx.strokeStyle = '#38bdf8';
    olCtx.stroke();
    olCtx.setLineDash([]);
  }

  olNodes.forEach((node, idx) => {
    olCtx.beginPath();
    olCtx.arc(node.x, node.y, currentNode === idx ? 12 : 9, 0, Math.PI * 2);
    olCtx.fillStyle = currentNode === idx ? '#38bdf8' : '#1e1b4b';
    olCtx.fill();
    olCtx.lineWidth = 3;
    olCtx.strokeStyle = currentNode === idx ? '#ffffff' : '#8b5cf6';
    olCtx.stroke();
  });
}

function getCanvasCoords(e, olCanvas) {
  const rect = olCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (olCanvas.width / rect.width),
    y: (clientY - rect.top) * (olCanvas.height / rect.height)
  };
}

function findNearestNode(pos) {
  for (let i = 0; i < olNodes.length; i++) {
    const dx = pos.x - olNodes[i].x;
    const dy = pos.y - olNodes[i].y;
    if (Math.hypot(dx, dy) < 28) return i;
  }
  return null;
}

const olCanvasEl = document.getElementById('oneLineCanvas');
if (olCanvasEl) {
  const handleStart = (e) => {
    if (olCompleted) return;
    e.preventDefault();
    const pos = getCanvasCoords(e, olCanvasEl);
    const hitNode = findNearestNode(pos);
    const isAllowedStart = visitedEdges.length > 0 || hitNode === 2 || hitNode === 3;
    if (hitNode !== null && isAllowedStart && (visitedEdges.length === 0 || hitNode === currentNode)) {
      currentNode = hitNode;
      isDrawingOL = true;
      pointerPos = pos;
      drawOneLine();
    }
  };

  const handleMove = (e) => {
    if (!isDrawingOL || olCompleted) return;
    e.preventDefault();
    pointerPos = getCanvasCoords(e, olCanvasEl);
    const hitNode = findNearestNode(pointerPos);

    if (hitNode !== null && hitNode !== currentNode) {
      const edgeIdx = getEdgeIndex(currentNode, hitNode);
      if (edgeIdx !== -1 && !visitedEdges.includes(edgeIdx)) {
        visitedEdges.push(edgeIdx);
        currentNode = hitNode;

        if (visitedEdges.length === olEdges.length) {
          olCompleted = true;
          isDrawingOL = false;
          const statusEl = document.getElementById('oneLineStatus');
          statusEl.innerText = "🎉 Keren! Semua garis tersambung sempurna!";
          statusEl.style.color = "#4ade80";
          drawOneLine();
          oneLineFinishTimeout = setTimeout(() => {
            oneLineFinishTimeout = null;
            pindahHalaman('pageOneLine', 'pageLevel3');
          }, 900);
          return;
        }
      }
    }
    drawOneLine();
  };

  const handleEnd = () => {
    if (!isDrawingOL || olCompleted) return;
    isDrawingOL = false;
    if (visitedEdges.length < olEdges.length) {
      const statusEl = document.getElementById('oneLineStatus');
      statusEl.innerText = "Terputus! Tekan 'Ulangi Gambar' untuk mencoba lagi.";
      statusEl.style.color = "#f87171";
    }
    drawOneLine();
  };

  olCanvasEl.addEventListener('mousedown', handleStart);
  olCanvasEl.addEventListener('mousemove', handleMove);
  window.addEventListener('mouseup', handleEnd);

  olCanvasEl.addEventListener('touchstart', handleStart, { passive: false });
  olCanvasEl.addEventListener('touchmove', handleMove, { passive: false });
  window.addEventListener('touchend', handleEnd);
}

// --- GAME SUDOKU 9x9 (LEVEL 3 SULIT) ---
// Didefinisikan per baris string (0 = kosong) agar bersih dan aman dari error
const SUDOKU_9X9_DATA = [
  "000260701",
  "680070090",
  "190004500",
  "820100040",
  "004602900",
  "050003028",
  "009300074",
  "040050036",
  "703018000"
];

function mulaiSudoku() {
  pindahHalaman('pageLevel3', 'pageSudoku');
  buatPapanSudoku();
}

function buatPapanSudoku() {
  const board = document.getElementById('sudokuBoard');
  if (!board) return;
  board.innerHTML = '';
  document.getElementById('errorSudoku').style.display = 'none';

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const input = document.createElement('input');
      input.type = 'tel';
      input.maxLength = 1;
      input.className = 'sudoku-cell';
      input.dataset.row = r;
      input.dataset.col = c;

      const val = Number(SUDOKU_9X9_DATA[r][c]);
      if (val !== 0) {
        input.value = val;
        input.readOnly = true;
        input.classList.add('fixed');
      } else {
        input.addEventListener('input', function () {
          // Hanya izinkan angka 1 sampai 9
          this.value = this.value.replace(/[^1-9]/g, '');
          this.style.backgroundColor = '';
        });
      }
      board.appendChild(input);
    }
  }
}

function resetSudoku() {
  buatPapanSudoku();
}

function cekSudoku() {
  const cells = document.querySelectorAll('.sudoku-cell');
  const grid = Array.from({ length: 9 }, () => Array(9).fill(0));
  let adaKosong = false;

  cells.forEach(cell => {
    const r = Number(cell.dataset.row);
    const c = Number(cell.dataset.col);
    const num = Number(cell.value);
    if (!num || num < 1 || num > 9) {
      adaKosong = true;
      if (!cell.readOnly) cell.style.backgroundColor = 'rgba(239, 68, 68, 0.25)';
    } else {
      grid[r][c] = num;
      if (!cell.readOnly) cell.style.backgroundColor = '';
    }
  });

  const errorEl = document.getElementById('errorSudoku');
  if (adaKosong) {
    errorEl.innerText = "Masih ada kotak yang kosong sayang, lengkapi dulu semua kotaknya! 🧩";
    errorEl.style.display = 'block';
    return;
  }

  for (let i = 0; i < 9; i++) {
    const rowSet = new Set();
    const colSet = new Set();
    for (let j = 0; j < 9; j++) {
      rowSet.add(grid[i][j]);
      colSet.add(grid[j][i]);
    }
    if (rowSet.size !== 9 || colSet.size !== 9) {
      errorEl.innerText = "Ada angka kembar di baris atau kolom yang sama, coba cek lagi ya! 😜";
      errorEl.style.display = 'block';
      return;
    }
  }

  for (let boxRow = 0; boxRow < 9; boxRow += 3) {
    for (let boxCol = 0; boxCol < 9; boxCol += 3) {
      const boxSet = new Set();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          boxSet.add(grid[boxRow + r][boxCol + c]);
        }
      }
      if (boxSet.size !== 9) {
        errorEl.innerText = "Ada angka kembar di dalam satu kotak wilayah 3×3! 🧐";
        errorEl.style.display = 'block';
        return;
      }
    }
  }

  errorEl.style.display = 'none';
  pindahHalaman('pageSudoku', 'pageCongrats');
}

function keluarKeAwal() {
  const musikSurat = document.getElementById('letterMusic');
  if (musikSurat) {
    musikSurat.pause();
    musikSurat.currentTime = 0;
  }

  const amplop = document.getElementById('amplop');
  if (amplop) {
    amplop.classList.remove('open');
  }

  skorGame = 0;
  document.getElementById('skorText').innerText = "0";
  document.getElementById('namaInput').value = "";
  document.getElementById('sandiInput').value = "";
  document.getElementById('umurInput').value = "";
  document.getElementById('mathInput').value = "";

  pindahHalaman('page6', 'page1');
}

function toggleSandi() {
  const inputSandi = document.getElementById('sandiInput');
  const tombolMata = document.getElementById('eyeBtn');

  if (inputSandi.type === "password") {
    inputSandi.type = "text";
    tombolMata.innerText = "🙈";
  } else {
    inputSandi.type = "password";
    tombolMata.innerText = "👁️";
  }
}
