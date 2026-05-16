
let currentQuote = null;
let favorites = JSON.parse(localStorage.getItem('dq_favs') || '[]');
let activeFilter = "All";
function init() {

  const d = new Date();
  document.getElementById('dateChip').textContent =
    d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const cf = document.getElementById('catFilter');
  cats.forEach(c => {
    const pill = document.createElement('button');
    pill.className = 'cat-pill' + (c === 'All' ? ' active' : '');
    pill.textContent = c;
    pill.onclick = () => filterCat(c, pill);
    cf.appendChild(pill);
  });

  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const idx = seed % quotes.length;
  showQuote(quotes[idx]);

  renderFavs();
}

function showQuote(q) {
  currentQuote = q;
  document.getElementById('quoteText').textContent = q.text;
  document.getElementById('quoteAuthor').textContent = '— ' + q.author;
  document.getElementById('quoteCat').textContent = q.cat;
  updateFavBtn();
}

function filterCat(cat, pill) {
  activeFilter = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  loadRandom();
}

function loadRandom() {
  const pool = activeFilter === 'All' ? quotes : quotes.filter(q => q.cat === activeFilter);
  let next;
  do {
    next = pool[Math.floor(Math.random() * pool.length)];
  } while (pool.length > 1 && next === currentQuote);
  showQuote(next);
}

function isFaved() {
  return favorites.some(f => f.text === currentQuote.text);
}

function updateFavBtn() {
  const btn = document.getElementById('favBtn');
  const icon = document.getElementById('favIcon');
  if (isFaved()) {
    btn.classList.add('fav-active');
    icon.textContent = '❤️';
  } else {
    btn.classList.remove('fav-active');
    icon.textContent = '🤍';
  }
}

function toggleFav() {
  if (isFaved()) {
    favorites = favorites.filter(f => f.text !== currentQuote.text);
    showToast('Removed from favorites');
  } else {
    favorites.push({ ...currentQuote });
    showToast('Added to favorites ❤️');
  }
  localStorage.setItem('dq_favs', JSON.stringify(favorites));
  updateFavBtn();
  renderFavs();
}

function renderFavs() {
  const list = document.getElementById('favList');
  if (favorites.length === 0) {
    list.innerHTML = '<div class="empty-msg">No saved quotes yet.<br>Tap 🤍 on a quote to save it!</div>';
    return;
  }
  list.innerHTML = favorites.map((f, i) => `
    <div class="fav-item">
      <button class="fav-del" onclick="deleteFav(${i})">✕</button>
      <div class="fav-q">"${f.text}"</div>
      <div class="fav-a">— ${f.author}</div>
      <span class="cat-tag">${f.cat}</span>
    </div>
  `).join('');
}

function deleteFav(i) {
  favorites.splice(i, 1);
  localStorage.setItem('dq_favs', JSON.stringify(favorites));
  renderFavs();
  updateFavBtn();
  showToast('Removed');
}


function openShare() {
  document.getElementById('sharePreview').textContent =
    `"${currentQuote.text}" — ${currentQuote.author}`;
  document.getElementById('overlay').classList.add('show');
}

function closeShare() {
  document.getElementById('overlay').classList.remove('show');
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('overlay')) closeShare();
}

function shareVia(method) {
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  if (method === 'whatsapp') {
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  } else if (method === 'twitter') {
    window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text), '_blank');
  } else if (method === 'copy') {
    navigator.clipboard.writeText(text).then(() => showToast('Copied! ✅'));
    closeShare();
    return;
  } else if (method === 'native') {
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text).then(() => showToast('Copied! ✅'));
    }
    closeShare();
    return;
  }
  closeShare();
}


function copyQuote() {
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard! ✅'));
}


let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}


function switchTab(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  if (id === 'favs') renderFavs();
}


init();
