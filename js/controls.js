/**
 * controls.js — UI interactions: sidebar, stats panel, layer toggles,
 *               base-layer switcher, search, coordinate display,
 *               measure tools (Leaflet.draw), map export
 */
(function () {
  'use strict';

  var map        = window.AppMap.map;
  var layers     = window.AppLayers;
  var drawnItems = window.AppMap.drawnItems;

  /* ══════════════════════════════════════════════
     SIDEBAR TOGGLE
     ══════════════════════════════════════════════ */
  var sidebar = document.getElementById('sidebar');
  document.getElementById('sidebar-toggle-btn').addEventListener('click', function () {
    sidebar.classList.toggle('collapsed');
    setTimeout(function () { map.invalidateSize(); }, 260);
  });

  /* ══════════════════════════════════════════════
     STATS PANEL TOGGLE
     ══════════════════════════════════════════════ */
  var statsPanel   = document.getElementById('stats-panel');
  var statsToggleBtn = document.getElementById('btn-stats-toggle');
  var spCloseBtn   = document.getElementById('sp-close-btn');
  var chartsInited = false;

  function openStats() {
    statsPanel.classList.remove('hidden');
    statsToggleBtn.classList.add('active');
    setTimeout(function () { map.invalidateSize(); }, 260);
    if (!chartsInited) {
      chartsInited = true;
      if (typeof window.AppCharts === 'function') window.AppCharts();
    }
  }

  function closeStats() {
    statsPanel.classList.add('hidden');
    statsToggleBtn.classList.remove('active');
    setTimeout(function () { map.invalidateSize(); }, 260);
  }

  statsToggleBtn.addEventListener('click', function () {
    if (statsPanel.classList.contains('hidden')) {
      openStats();
    } else {
      closeStats();
    }
  });
  spCloseBtn.addEventListener('click', closeStats);

  /* Auto-open stats on first load (desktop only) */
  if (window.innerWidth >= 1024) {
    openStats();
  }

  /* ══════════════════════════════════════════════
     BASE LAYER SWITCHER
     ══════════════════════════════════════════════ */
  var baseLayers  = window.AppMap.baseLayers;
  var activeBase  = baseLayers.osm;

  document.querySelectorAll('input[name="base-layer"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      map.removeLayer(activeBase);
      activeBase = baseLayers[this.value];
      map.addLayer(activeBase);
      activeBase.bringToBack();
    });
  });

  /* ══════════════════════════════════════════════
     LAYER TOGGLES
     ══════════════════════════════════════════════ */
  function bindToggle(id, layer) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', function () {
      if (this.checked) {
        map.addLayer(layer);
      } else {
        map.removeLayer(layer);
      }
    });
  }

  bindToggle('toggle-rivers',       layers.rivers);
  bindToggle('toggle-dams',         layers.dams);
  bindToggle('toggle-rain-stations',layers.rainStations);
  bindToggle('toggle-watersheds',   layers.watersheds);
  bindToggle('toggle-flood-high',   layers.floodHigh);
  bindToggle('toggle-flood-medium', layers.floodMed);
  bindToggle('toggle-flood-low',    layers.floodLow);

  /* ══════════════════════════════════════════════
     COORDINATE DISPLAY
     ══════════════════════════════════════════════ */
  var latEl = document.getElementById('coord-lat');
  var lngEl = document.getElementById('coord-lng');

  map.on('mousemove', function (e) {
    latEl.textContent = 'Lat: ' + e.latlng.lat.toFixed(5);
    lngEl.textContent = 'Lng: ' + e.latlng.lng.toFixed(5);
  });

  /* ══════════════════════════════════════════════
     SEARCH (Nominatim geocoder)
     ══════════════════════════════════════════════ */
  var searchInput   = document.getElementById('search-input');
  var searchBtn     = document.getElementById('search-btn');
  var searchResults = document.getElementById('search-results');
  var searchMarker  = null;
  var searchTimeout = null;

  function doSearch(q) {
    if (!q.trim()) return;
    var url = 'https://nominatim.openstreetmap.org/search?format=json&limit=5&q=' +
              encodeURIComponent(q + ', Maroc') +
              '&viewbox=-7.6,34.6,-5.0,33.3&bounded=0';

    fetch(url, { headers: { 'Accept-Language': 'fr' } })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        searchResults.innerHTML = '';
        if (!data.length) {
          searchResults.innerHTML = '<div class="search-result-item">Aucun résultat</div>';
          searchResults.classList.remove('hidden');
          return;
        }
        data.forEach(function (item) {
          var el = document.createElement('div');
          el.className = 'search-result-item';
          el.textContent = item.display_name.split(',').slice(0, 3).join(', ');
          el.addEventListener('click', function () {
            var lat = parseFloat(item.lat);
            var lng = parseFloat(item.lon);
            map.setView([lat, lng], 13, { animate: true });
            if (searchMarker) map.removeLayer(searchMarker);
            searchMarker = L.circleMarker([lat, lng], {
              radius: 10, color: '#00b4d8', fillColor: '#00b4d8',
              fillOpacity: 0.6, weight: 3
            }).addTo(map).bindPopup('<b>' + el.textContent + '</b>').openPopup();
            searchResults.classList.add('hidden');
          });
          searchResults.appendChild(el);
        });
        searchResults.classList.remove('hidden');
      })
      .catch(function () {
        searchResults.innerHTML = '<div class="search-result-item">Erreur de connexion</div>';
        searchResults.classList.remove('hidden');
      });
  }

  searchBtn.addEventListener('click', function () { doSearch(searchInput.value); });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') doSearch(this.value);
  });
  searchInput.addEventListener('input', function () {
    clearTimeout(searchTimeout);
    if (this.value.length >= 3) {
      searchTimeout = setTimeout(function () { doSearch(searchInput.value); }, 600);
    } else {
      searchResults.classList.add('hidden');
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#search-input') && !e.target.closest('#search-btn') && !e.target.closest('#search-results')) {
      searchResults.classList.add('hidden');
    }
  });

  /* ══════════════════════════════════════════════
     MEASURE TOOLS (Leaflet.draw)
     ══════════════════════════════════════════════ */
  var toast        = document.getElementById('measure-toast');
  var toastVal     = document.getElementById('measure-toast-val');
  var btnDist      = document.getElementById('btn-measure-dist');
  var btnArea      = document.getElementById('btn-measure-area');
  var btnClear     = document.getElementById('btn-clear-measure');
  var toastClose   = document.getElementById('measure-toast-close');

  var activeDrawHandler = null;
  var measureMode       = null;

  /* Helper: geodesic area from latlng array (Shoelace on sphere approx.) */
  function geodesicArea(latlngs) {
    var R = 6378137;
    var pts = latlngs.length;
    if (pts < 3) return 0;
    var sum = 0;
    for (var i = 0; i < pts; i++) {
      var p1 = latlngs[i];
      var p2 = latlngs[(i + 1) % pts];
      sum += (p2.lng - p1.lng) * Math.PI / 180 *
             (2 + Math.sin(p1.lat * Math.PI / 180) + Math.sin(p2.lat * Math.PI / 180));
    }
    return Math.abs(sum * R * R / 2);
  }

  function cancelDraw() {
    if (activeDrawHandler) {
      try { activeDrawHandler.disable(); } catch (ex) {}
      activeDrawHandler = null;
    }
    measureMode = null;
    btnDist.classList.remove('active');
    btnArea.classList.remove('active');
  }

  function showToast(text) {
    toastVal.textContent = text;
    toast.classList.remove('hidden');
  }

  toastClose.addEventListener('click', function () {
    toast.classList.add('hidden');
  });

  /* Distance measure */
  btnDist.addEventListener('click', function () {
    if (measureMode === 'distance') { cancelDraw(); return; }
    cancelDraw();
    measureMode = 'distance';
    btnDist.classList.add('active');
    btnClear.classList.remove('hidden');

    activeDrawHandler = new L.Draw.Polyline(map, {
      shapeOptions: { color: '#00b4d8', weight: 3, opacity: 0.9, dashArray: '8 4' },
      repeatMode: false,
      metric: true,
      feet: false,
      tooltipText: 'Cliquez pour ajouter un point. Double-clic pour terminer.'
    });
    activeDrawHandler.enable();
  });

  /* Area measure */
  btnArea.addEventListener('click', function () {
    if (measureMode === 'area') { cancelDraw(); return; }
    cancelDraw();
    measureMode = 'area';
    btnArea.classList.add('active');
    btnClear.classList.remove('hidden');

    activeDrawHandler = new L.Draw.Polygon(map, {
      shapeOptions: { color: '#f4a261', weight: 2.5, opacity: 0.9, fillColor: '#f4a261', fillOpacity: 0.2 },
      repeatMode: false,
      allowIntersection: false
    });
    activeDrawHandler.enable();
  });

  /* Draw completed */
  map.on(L.Draw.Event.CREATED, function (e) {
    drawnItems.addLayer(e.layer);
    cancelDraw();

    if (e.layerType === 'polyline') {
      var latlngs = e.layer.getLatLngs();
      var dist = 0;
      for (var i = 0; i < latlngs.length - 1; i++) {
        dist += latlngs[i].distanceTo(latlngs[i + 1]);
      }
      if (dist >= 1000) {
        showToast('Distance : ' + (dist / 1000).toFixed(2) + ' km');
      } else {
        showToast('Distance : ' + dist.toFixed(0) + ' m');
      }
    }

    if (e.layerType === 'polygon') {
      var pts = e.layer.getLatLngs()[0];
      var areaSqM = geodesicArea(pts);
      if (areaSqM >= 1e6) {
        showToast('Surface : ' + (areaSqM / 1e6).toFixed(3) + ' km²');
      } else {
        showToast('Surface : ' + (areaSqM / 1e4).toFixed(2) + ' ha');
      }
    }
  });

  /* Clear measure button */
  btnClear.addEventListener('click', function () {
    drawnItems.clearLayers();
    cancelDraw();
    toast.classList.add('hidden');
    btnClear.classList.add('hidden');
  });

  /* ══════════════════════════════════════════════
     EXPORT MAP AS PNG (html2canvas)
     ══════════════════════════════════════════════ */
  document.getElementById('btn-export').addEventListener('click', function () {
    var mapEl = document.getElementById('map');
    var btn   = this;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Export…</span>';
    btn.disabled = true;

    html2canvas(mapEl, {
      useCORS: true,
      allowTaint: true,
      scale: 1.5,
      backgroundColor: '#0d1b2a',
      logging: false
    }).then(function (canvas) {
      var link = document.createElement('a');
      link.download = 'WebSIG_RSK_' + new Date().toISOString().slice(0,10) + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }).catch(function (err) {
      console.error('Export error:', err);
      alert('Erreur lors de l\'export. Vérifiez les permissions CORS.');
    }).finally(function () {
      btn.innerHTML = '<i class="fas fa-download"></i><span>Export PNG</span>';
      btn.disabled  = false;
    });
  });

  /* ══════════════════════════════════════════════
     MOBILE MENU
     ══════════════════════════════════════════════ */
  document.getElementById('mobile-menu-btn').addEventListener('click', function () {
    sidebar.classList.toggle('collapsed');
  });

  /* ══════════════════════════════════════════════
     KEYBOARD SHORTCUTS
     ══════════════════════════════════════════════ */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      cancelDraw();
      searchResults.classList.add('hidden');
    }
  });

})();
