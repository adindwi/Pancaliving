
const DATA = [
  {id:1,judul:"Kerja bakti pembersihkan sungai",sila:3,prov:"Jawa Tengah",kota:"Semarang",tanggal:"2 Apr 2025",badge:"Penjaga Bumi",verified:true},
  {id:2,judul:"Musyawarah desa digital RT 05",sila:4,prov:"Jawa Timur",kota:"Malang",tanggal:"1 Apr 2025",badge:"Suara Rakyat",verified:true},
  {id:3,judul:"Bantuan korban banjir Bekasi",sila:2,prov:"Jawa Barat",kota:"Bekasi",tanggal:"30 Mar 2025",badge:"Pahlawan Kemanusiaan",verified:true},
  {id:4,judul:"Pembangunan mushola bersama",sila:1,prov:"D.I. Yogyakarta",kota:"Sleman",tanggal:"28 Mar 2025",badge:"Cahaya Iman",verified:true},
  {id:5,judul:"Beasiswa siswa kurang mampu",sila:5,prov:"Aceh",kota:"Banda Aceh",tanggal:"27 Mar 2025",badge:"Pejuang Keadilan",verified:true},
  {id:6,judul:"Festival budaya lintas suku",sila:3,prov:"Papua",kota:"Jayapura",tanggal:"25 Mar 2025",badge:"Bhinneka Tunggal Ika",verified:true},
  {id:7,judul:"Donor darah massal PMI",sila:2,prov:"DKI Jakarta",kota:"Jakarta",tanggal:"24 Mar 2025",badge:"Pahlawan Kemanusiaan",verified:true},
  {id:8,judul:"Pembagian sembako gratis",sila:5,prov:"Bali",kota:"Denpasar",tanggal:"22 Mar 2025",badge:"Pejuang Keadilan",verified:true},
];
document.querySelectorAll('.island').forEach(el => {
  el.addEventListener('click', () => {
    const prov = el.dataset.prov;
    alert("Kamu klik: " + prov);
  });
});
const SILA_COLORS = {1:'#E63946',2:'#E07B39',3:'#2D6A4F',4:'#1D3557',5:'#7B2D8B'};
const SILA_BG = {1:'#FEF2F2',2:'#FFF7ED',3:'#F0FDF4',4:'#EFF6FF',5:'#FAF5FF'};
const SILA_NAMES = {1:'Ketuhanan',2:'Kemanusiaan',3:'Persatuan',4:'Kerakyatan',5:'Keadilan'};
const BADGES_BY_SILA = {1:'Cahaya Iman',2:'Pahlawan Kemanusiaan',3:'Penjaga Persatuan',4:'Suara Rakyat',5:'Pejuang Keadilan'};
let activeSila = 0, pending = [], activeTab = 'radar';
let radarChart = null, trendChart = null;

function showSection(id) {
  ['beranda','peta','meter','kontribusi'].forEach(s => {
    document.getElementById('sec-'+s).style.display = s===id ? '' : 'none';
  });
  document.querySelectorAll('.nav-link').forEach((el,i) => {
    el.classList.toggle('active', el.textContent.toLowerCase().includes(id.slice(0,4)));
  });
  if(id==='meter') setTimeout(initCharts,100);
  if(id==='peta') renderProvList();
}

function filterSila(n, el) {
  activeSila = activeSila === n ? 0 : n;
  document.querySelectorAll('.sila-badge').forEach(b => b.classList.remove('active'));
  if(activeSila !== 0) el.classList.add('active');
  renderFeed();
}

function renderFeed() {
  const list = document.getElementById('feed-list');
  const filtered = activeSila ? DATA.filter(d => d.sila === activeSila && d.verified) : DATA.filter(d => d.verified);
  list.innerHTML = filtered.slice(0,6).map(d => `
    <div class="feed-card" onclick="showDetail(${d.id})">
      <div class="feed-sila-dot" style="background:${SILA_BG[d.sila]};color:${SILA_COLORS[d.sila]}">S${d.sila}</div>
      <div class="feed-body">
        <div class="feed-title">${d.judul}</div>
        <div class="feed-meta">
          <span class="feed-tag" style="background:${SILA_BG[d.sila]};color:${SILA_COLORS[d.sila]}">${SILA_NAMES[d.sila]}</span>
          <span class="feed-loc">📍 ${d.kota}, ${d.prov}</span>
          <span>${d.tanggal}</span>
        </div>
      </div>
    </div>`).join('');
}

function showDetail(id) {
  const d = DATA.find(x => x.id === id);
  if(!d) return;
  showNotif(`✅ ${d.judul} — Badge: "${d.badge}"`);
}

function renderProvList() {
  const provs = [...new Set(DATA.map(d => d.prov))];
  const list = document.getElementById('prov-list');
  list.innerHTML = provs.map(p => {
    const count = DATA.filter(d => d.prov === p).length;
    const dominant = DATA.filter(d=>d.prov===p).sort()[0];
    const c = dominant ? SILA_COLORS[dominant.sila] : '#888';
    const bg = dominant ? SILA_BG[dominant.sila] : '#f5f5f5';
    return `<div class="prov-chip" style="background:${bg};color:${c};border-color:${c}20" onclick="showProv('${p}')">${p} (${count})</div>`;
  }).join('');
}

function showProv(prov) {
  const items = DATA.filter(d => d.prov === prov);
  const detail = document.getElementById('prov-detail');
  document.getElementById('prov-name').textContent = prov;
  document.getElementById('prov-count').textContent = items.length + ' aksi tercatat';
  document.getElementById('prov-feed').innerHTML = items.map(d =>
    `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="width:8px;height:8px;border-radius:50%;background:${SILA_COLORS[d.sila]};flex-shrink:0"></div>
      <div style="font-size:12px;color:#1a1a1a">${d.judul}</div>
      <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:${SILA_BG[d.sila]};color:${SILA_COLORS[d.sila]};margin-left:auto;white-space:nowrap">S${d.sila}</span>
    </div>`
  ).join('') + `<div style="padding-top:8px;font-size:11px;color:var(--muted)">Status: Terverifikasi & Dipublikasikan</div>`;
  detail.style.display = '';
}

function initCharts() {
  initRadar();
  if(activeTab === 'trend') initTrend();
  renderBars();
  renderRanking();
}

function initRadar() {
  const ctx = document.getElementById('radarChart');
  if(!ctx) return;
  if(radarChart) {radarChart.destroy(); radarChart=null;}
  const counts = [1,2,3,4,5].map(s => DATA.filter(d=>d.sila===s).length);
  const max = Math.max(...counts);
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Ketuhanan','Kemanusiaan','Persatuan','Kerakyatan','Keadilan'],
      datasets: [{
        data: counts,
        backgroundColor: 'rgba(29,53,87,0.15)',
        borderColor: '#1D3557',
        borderWidth: 2,
        pointBackgroundColor: ['#E63946','#E07B39','#2D6A4F','#1D3557','#7B2D8B'],
        pointRadius: 5
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0, max: max + 1,
          ticks: { display: false, stepSize: 1 },
          grid: { color: 'rgba(0,0,0,0.08)' },
          pointLabels: { font: { size: 10, family: 'DM Sans' }, color: '#374151' }
        }
      }
    }
  });
}

function initTrend() {
  const ctx = document.getElementById('trendChart');
  if(!ctx || trendChart) return;
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun'];
  trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {label:'Sila I', data:[12,18,15,22,19,25], borderColor:'#E63946', tension:0.4, fill:false, pointRadius:3},
        {label:'Sila II', data:[8,14,20,16,22,18], borderColor:'#E07B39', tension:0.4, fill:false, pointRadius:3},
        {label:'Sila III', data:[15,12,18,24,20,28], borderColor:'#2D6A4F', tension:0.4, fill:false, pointRadius:3},
        {label:'Sila IV', data:[10,16,12,18,15,20], borderColor:'#1D3557', tension:0.4, fill:false, pointRadius:3},
        {label:'Sila V', data:[6,10,14,12,18,16], borderColor:'#7B2D8B', tension:0.4, fill:false, pointRadius:3},
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { font: { size: 11, family:'DM Sans' } } } },
      scales: {
        x: { ticks: { font: { size: 11 } } },
        y: { ticks: { font: { size: 11 } }, beginAtZero: true }
      }
    }
  });
}

function renderBars() {
  const bars = document.getElementById('sila-bars');
  if(!bars) return;
  const counts = [1,2,3,4,5].map(s => DATA.filter(d=>d.sila===s).length);
  const max = Math.max(...counts);
  bars.innerHTML = [1,2,3,4,5].map((s,i) => `
    <div class="sila-bar-row">
      <span class="sila-bar-label" style="color:${SILA_COLORS[s]}">Sila ${s}</span>
      <div class="sila-bar-track"><div class="sila-bar-fill" style="width:${Math.round(counts[i]/max*100)}%;background:${SILA_COLORS[s]}"></div></div>
      <span class="sila-bar-pct" style="color:${SILA_COLORS[s]}">${counts[i]} aksi</span>
    </div>`).join('');
}

function renderRanking() {
  const rl = document.getElementById('ranking-list');
  if(!rl) return;
  const provCounts = {};
  DATA.forEach(d => provCounts[d.prov] = (provCounts[d.prov]||0) + 1);
  const sorted = Object.entries(provCounts).sort((a,b)=>b[1]-a[1]).slice(0,6);
  rl.innerHTML = sorted.map(([prov, count], i) => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
      <span style="font-size:16px;font-weight:700;color:${i<3?'#F4A261':'var(--muted)'};width:24px;font-family:Playfair Display,serif">${i+1}</span>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:500;color:#1a1a1a">${prov}</div>
        <div style="font-size:11px;color:var(--muted)">${count} aksi tercatat</div>
      </div>
      <div style="height:6px;width:${Math.round(count/3*100)}px;max-width:80px;background:#1D3557;border-radius:3px;opacity:0.6"></div>
    </div>`).join('');
}

function switchTab(tab, el) {
  activeTab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  ['radar','trend','ranking'].forEach(t => {
    const el = document.getElementById('tab-'+t);
    if(el) el.style.display = t===tab ? '' : 'none';
  });
  if(tab==='trend') setTimeout(initTrend, 50);
}

const KEYWORDS = {
  1: ['ibadah','masjid','gereja','pura','vihara','sholat','doa','agama','rohani','mushola','iman','spiritual'],
  2: ['korban','banjir','bantuan','donor','darah','sosial','panti','yatim','fakir','miskin','kesehatan','obat','ambulan','kemanusiaan'],
  3: ['kerja bakti','suku','budaya','festival','gotong royong','bersama','lintas','bangsa','nasional','nusantara','persatuan','bhinneka'],
  4: ['musyawarah','mufakat','desa','rapat','warga','aspirasi','suara','diskusi','demokrasi','keputusan','pemilihan'],
  5: ['beasiswa','sembako','gratis','pendidikan','miskin','adil','merata','akses','fasilitas','publik','keadilan']
};

function autoDetect() {
  const text = (document.getElementById('f-judul').value + ' ' + document.getElementById('f-narasi').value).toLowerCase();
  if(text.trim().length < 5) { document.getElementById('detect-box').style.display='none'; return; }
  
  let scores = {};
  for(let [sila, kws] of Object.entries(KEYWORDS)) {
    scores[sila] = kws.filter(k => text.includes(k)).length;
  }
  const maxSila = Object.entries(scores).sort((a,b)=>b[1]-a[1])[0];
  if(maxSila[1] > 0) {
    const s = parseInt(maxSila[0]);
    document.getElementById('detect-box').style.display = '';
    document.getElementById('detect-sila').innerHTML = `<span style="font-size:11px">Sila ${s} — ${SILA_NAMES[s]}</span><span style="font-size:10px;padding:2px 8px;border-radius:4px;background:${SILA_BG[s]};color:${SILA_COLORS[s]};margin-left:auto">${SILA_NAMES[s]}</span>`;
    document.getElementById('detect-badge').innerHTML = `<span style="font-size:11px">Badge yang akan diterima:</span><span style="font-size:10px;padding:2px 8px;border-radius:4px;background:${SILA_BG[s]};color:${SILA_COLORS[s]};margin-left:auto;font-weight:500">${BADGES_BY_SILA[s]}</span>`;
    document.getElementById('f-sila').value = s;
  } else {
    document.getElementById('detect-box').style.display = 'none';
  }
}

function submitForm() {
  const judul = document.getElementById('f-judul').value.trim();
  const prov = document.getElementById('f-prov').value;
  const sila = parseInt(document.getElementById('f-sila').value);
  if(!judul || !prov || !sila) { showNotif('⚠ Harap lengkapi semua field'); return; }
  const newEntry = {id:Date.now(),judul,sila,prov,kota:prov,tanggal:'Hari ini',badge:BADGES_BY_SILA[sila],verified:false};
  pending.unshift(newEntry);
  renderPending();
  document.getElementById('f-judul').value = '';
  document.getElementById('f-narasi').value = '';
  document.getElementById('f-sila').value = '';
  document.getElementById('f-prov').value = '';
  document.getElementById('detect-box').style.display = 'none';
  showNotif(`🎖 Berhasil! Badge "${BADGES_BY_SILA[sila]}" siap diterima setelah verifikasi`);
}

function renderPending() {
  const pl = document.getElementById('pending-list');
  if(!pl) return;
  pl.innerHTML = pending.map(d => `
    <div class="feed-card" style="opacity:0.8;border-style:dashed">
      <div class="feed-sila-dot" style="background:${SILA_BG[d.sila]};color:${SILA_COLORS[d.sila]}">S${d.sila}</div>
      <div class="feed-body">
        <div class="feed-title">${d.judul}</div>
        <div class="feed-meta">
          <span class="feed-tag" style="background:#FEF9C3;color:#854D0E">Menunggu Moderasi</span>
          <span class="feed-loc">📍 ${d.prov}</span>
        </div>
      </div>
    </div>`).join('') || '<div style="font-size:12px;color:var(--muted);padding:12px 0">Belum ada kontribusi yang dikirim.</div>';
}

function showNotif(msg) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 3500);
}

function updateHeatmap(val) {
  showNotif('🗺 Heatmap diperbarui: ' + (val || 'Semua Sila'));
}

document.querySelectorAll('.island').forEach(el => {
  el.addEventListener('mouseenter', function() { this.style.opacity = '1'; this.style.filter = 'brightness(1.15)'; });
  el.addEventListener('mouseleave', function() { this.style.opacity = '0.75'; this.style.filter = 'none'; });
  el.addEventListener('click', function() {
    const prov = this.dataset.prov;
    showSection('peta');
    setTimeout(()=>{ renderProvList(); showProv(DATA.find(d=>d.prov.includes(prov.split(' ')[0]))?.prov || prov); }, 50);
  });
});

renderFeed();
renderPending();
renderProvList();
