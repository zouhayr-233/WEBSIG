/**
 * map.js — Leaflet map initialization, base layers, mini-map, scale
 * Exposes: window.AppMap = { map, baseLayers, drawnItems }
 */
(function () {
  'use strict';

  /* ── Map init ── */
  const map = L.map('map', {
    center: [34.02, -6.83],
    zoom: 10,
    zoomControl: false,
    attributionControl: true
  });

  /* ── Zoom control (top-right, below north arrow) ── */
  L.control.zoom({ position: 'topright' }).addTo(map);

  /* ── Base tile layers ── */
  const osmLayer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }
  );

  const satelliteLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DigitalGlobe, GeoEye, i-cubed, USDA FSA, USGS, AEX, Getmapping, Aerogrid, IGN, IGP, UPR-EGP',
      maxZoom: 19
    }
  );

  const terrainLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri &mdash; Source: USGS, Esri, TANA, DeLorme, and NPS',
      maxZoom: 13
    }
  );

  /* Add default base layer */
  osmLayer.addTo(map);

  /* ── Scale control ── */
  L.control.scale({
    position: 'bottomleft',
    imperial: false,
    maxWidth: 180
  }).addTo(map);

  /* ── Mini-map ── */
  const miniTile = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    { maxZoom: 19, attribution: '' }
  );

  const miniMap = new L.Control.MiniMap(miniTile, {
    position: 'bottomright',
    toggleDisplay: true,
    minimized: false,
    width: 148,
    height: 110,
    zoomLevelOffset: -6,
    aimingRectOptions:   { color: '#00b4d8', weight: 2, fillOpacity: 0.1 },
    shadowRectOptions:   { color: '#0077b6', weight: 1, opacity: 0.5, fillOpacity: 0 },
    mapOptions: {
      scrollWheelZoom: false,
      doubleClickZoom: false,
      dragging:        false,
      touchZoom:       false
    }
  });
  miniMap.addTo(map);

  /* ── Feature group for Leaflet.draw measurements ── */
  const drawnItems = new L.FeatureGroup();
  map.addLayer(drawnItems);

  /* ── Export global namespace ── */
  window.AppMap = {
    map:         map,
    drawnItems:  drawnItems,
    baseLayers: {
      osm:       osmLayer,
      satellite: satelliteLayer,
      terrain:   terrainLayer
    }
  };

  /* ── Hide loading overlay after tiles settle ── */
  map.once('load', function () {
    _hideLoader();
  });
  setTimeout(_hideLoader, 2200);

  function _hideLoader() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay && !overlay.classList.contains('fade-out')) {
      overlay.classList.add('fade-out');
      setTimeout(function () { overlay.style.display = 'none'; }, 520);
    }
  }

})();
