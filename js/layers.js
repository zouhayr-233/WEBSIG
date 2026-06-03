/**
 * layers.js — GeoJSON data definitions + Leaflet layer creation
 * All geographic data is embedded here (no fetch needed → works from file://)
 * Exposes: window.AppLayers = { rivers, dams, rainStations, watersheds, floodHigh, floodMed, floodLow }
 */
(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     GeoJSON DATA — Rabat-Salé-Kénitra, Maroc
     Coordinates: [longitude, latitude]  (GeoJSON spec)
     ══════════════════════════════════════════════ */

  /* ── Rivers ── */
  var RIVERS_DATA = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Oued Bou Regreg",
          "name_ar": "واد أبو رقراق",
          "length_km": 240,
          "flow_rate_m3s": 18.4,
          "basin": "Bassin de Bou Regreg",
          "regime": "Permanent",
          "outlet": "Océan Atlantique (Rabat/Salé)"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [-5.82, 33.68], [-5.95, 33.72], [-6.05, 33.73],
            [-6.15, 33.75], [-6.25, 33.75], [-6.35, 33.73],
            [-6.44, 33.72], [-6.52, 33.70], [-6.60, 33.72],
            [-6.63, 33.77], [-6.65, 33.84], [-6.67, 33.90],
            [-6.70, 33.96], [-6.74, 34.00], [-6.78, 34.03],
            [-6.82, 34.05], [-6.86, 34.04]
          ]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Oued Sebou",
          "name_ar": "واد سبو",
          "length_km": 458,
          "flow_rate_m3s": 85.2,
          "basin": "Bassin du Sebou",
          "regime": "Permanent",
          "outlet": "Océan Atlantique (Kénitra)"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [-5.10, 34.04], [-5.28, 34.08], [-5.45, 34.12],
            [-5.60, 34.15], [-5.75, 34.16], [-5.88, 34.17],
            [-6.00, 34.18], [-6.12, 34.19], [-6.22, 34.21],
            [-6.32, 34.23], [-6.40, 34.24], [-6.48, 34.25],
            [-6.55, 34.26], [-6.60, 34.26], [-6.65, 34.28]
          ]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Oued Bouregreg — tronçon estuaire",
          "name_ar": "مصب واد أبو رقراق",
          "length_km": 12,
          "flow_rate_m3s": 18.4,
          "basin": "Bassin de Bou Regreg",
          "regime": "Estuarien",
          "outlet": "Océan Atlantique"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [-6.82, 34.05], [-6.83, 34.03], [-6.84, 34.02],
            [-6.83, 34.01], [-6.83, 34.00]
          ]
        }
      }
    ]
  };

  /* ── Dams & Reservoirs ── */
  var DAMS_DATA = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Barrage Sidi Mohamed Ben Abdellah",
          "abbr": "SMBA",
          "river": "Oued Bou Regreg",
          "capacity_Mm3": 730,
          "height_m": 68,
          "year_built": 1974,
          "current_level_pct": 68,
          "surface_km2": 38,
          "type": "Barrage en remblai",
          "usage": "Alimentation en eau potable · Irrigation"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [-6.608, 33.728]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Réservoir SMBA",
          "type_geom": "reservoir"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.608, 33.728], [-6.594, 33.720], [-6.578, 33.715],
            [-6.562, 33.712], [-6.550, 33.715], [-6.538, 33.720],
            [-6.530, 33.728], [-6.535, 33.738], [-6.548, 33.745],
            [-6.560, 33.750], [-6.575, 33.752], [-6.590, 33.748],
            [-6.602, 33.742], [-6.610, 33.736], [-6.608, 33.728]
          ]]
        }
      }
    ]
  };

  /* ── Rain Stations ── */
  var RAIN_STATIONS_DATA = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Station Rabat-Agdal",
          "code": "RSK-01",
          "altitude_m": 75,
          "annual_rainfall_mm": 540,
          "last_reading_mm": 12.4,
          "last_reading_date": "2024-11-28",
          "status": "Opérationnelle",
          "operator": "DMN"
        },
        "geometry": { "type": "Point", "coordinates": [-6.856, 34.005] }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Station Salé Ville",
          "code": "RSK-02",
          "altitude_m": 30,
          "annual_rainfall_mm": 495,
          "last_reading_mm": 9.8,
          "last_reading_date": "2024-11-28",
          "status": "Opérationnelle",
          "operator": "DMN"
        },
        "geometry": { "type": "Point", "coordinates": [-6.793, 34.053] }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Station Kénitra Port",
          "code": "RSK-03",
          "altitude_m": 15,
          "annual_rainfall_mm": 465,
          "last_reading_mm": 8.1,
          "last_reading_date": "2024-11-28",
          "status": "Opérationnelle",
          "operator": "DMN"
        },
        "geometry": { "type": "Point", "coordinates": [-6.582, 34.261] }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Station Khémisset",
          "code": "RSK-04",
          "altitude_m": 460,
          "annual_rainfall_mm": 410,
          "last_reading_mm": 6.5,
          "last_reading_date": "2024-11-27",
          "status": "Opérationnelle",
          "operator": "ABHBC"
        },
        "geometry": { "type": "Point", "coordinates": [-6.065, 33.822] }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Station Sidi Kacem",
          "code": "RSK-05",
          "altitude_m": 174,
          "annual_rainfall_mm": 520,
          "last_reading_mm": 11.2,
          "last_reading_date": "2024-11-28",
          "status": "Opérationnelle",
          "operator": "ABHBC"
        },
        "geometry": { "type": "Point", "coordinates": [-5.712, 34.224] }
      }
    ]
  };

  /* ── Flood Risk Zones ── */
  var FLOOD_ZONES_DATA = {
    "type": "FeatureCollection",
    "features": [
      /* ─ HIGH RISK ─ */
      {
        "type": "Feature",
        "properties": {
          "risk_level": "Élevé",
          "risk_code": "high",
          "area_km2": 48.6,
          "population_exposed": 42000,
          "flood_depth_m": "≥ 2",
          "last_flood_year": 2022,
          "recurrence_yr": 10,
          "mitigation_measures": "Digue de protection Salé, système d'alerte précoce, plan ORSEC",
          "zone_name": "Plaine inondable Bou Regreg — Salé"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.853, 34.027], [-6.838, 34.018], [-6.820, 34.015],
            [-6.805, 34.022], [-6.798, 34.038], [-6.802, 34.055],
            [-6.818, 34.065], [-6.838, 34.068], [-6.852, 34.058],
            [-6.858, 34.043], [-6.853, 34.027]
          ]]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "risk_level": "Élevé",
          "risk_code": "high",
          "area_km2": 62.4,
          "population_exposed": 55000,
          "flood_depth_m": "≥ 2",
          "last_flood_year": 2021,
          "recurrence_yr": 10,
          "mitigation_measures": "Remblais routiers, canaux de drainage, évacuations préventives",
          "zone_name": "Plaine inondable Sebou — Kénitra Nord"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.625, 34.232], [-6.602, 34.225], [-6.580, 34.225],
            [-6.562, 34.235], [-6.558, 34.250], [-6.565, 34.268],
            [-6.582, 34.280], [-6.602, 34.285], [-6.622, 34.278],
            [-6.635, 34.262], [-6.635, 34.245], [-6.625, 34.232]
          ]]
        }
      },
      /* ─ MEDIUM RISK ─ */
      {
        "type": "Feature",
        "properties": {
          "risk_level": "Moyen",
          "risk_code": "medium",
          "area_km2": 124.8,
          "population_exposed": 18500,
          "flood_depth_m": "0,5 – 2",
          "last_flood_year": 2018,
          "recurrence_yr": 25,
          "mitigation_measures": "Aménagement du lit mineur, reboisement des berges, règlement d'urbanisme",
          "zone_name": "Vallée Bou Regreg — tronçon moyen"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.752, 33.880], [-6.718, 33.862], [-6.688, 33.858],
            [-6.660, 33.865], [-6.645, 33.885], [-6.648, 33.912],
            [-6.662, 33.935], [-6.685, 33.948], [-6.712, 33.952],
            [-6.738, 33.945], [-6.758, 33.928], [-6.765, 33.908],
            [-6.758, 33.890], [-6.752, 33.880]
          ]]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "risk_level": "Moyen",
          "risk_code": "medium",
          "area_km2": 88.2,
          "population_exposed": 8200,
          "flood_depth_m": "0,5 – 2",
          "last_flood_year": 2020,
          "recurrence_yr": 20,
          "mitigation_measures": "Curage du lit, protection des berges, zones tampon agricoles",
          "zone_name": "Plaine du Sebou — amont Kénitra"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.662, 34.200], [-6.628, 34.188], [-6.598, 34.185],
            [-6.565, 34.190], [-6.548, 34.208], [-6.545, 34.228],
            [-6.555, 34.242], [-6.572, 34.252], [-6.595, 34.255],
            [-6.622, 34.248], [-6.645, 34.232], [-6.655, 34.215],
            [-6.662, 34.200]
          ]]
        }
      },
      /* ─ LOW RISK ─ */
      {
        "type": "Feature",
        "properties": {
          "risk_level": "Faible",
          "risk_code": "low",
          "area_km2": 523.0,
          "population_exposed": 1200,
          "flood_depth_m": "< 0,5",
          "last_flood_year": 2010,
          "recurrence_yr": 100,
          "mitigation_measures": "Surveillance hydrologique, cartographie des zones humides, restrictions de construction",
          "zone_name": "Bassin amont Bou Regreg — zone de retenue SMBA"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.658, 33.692], [-6.628, 33.680], [-6.598, 33.672],
            [-6.568, 33.668], [-6.542, 33.672], [-6.522, 33.685],
            [-6.515, 33.705], [-6.520, 33.728], [-6.535, 33.750],
            [-6.555, 33.768], [-6.578, 33.778], [-6.605, 33.780],
            [-6.630, 33.772], [-6.650, 33.758], [-6.662, 33.738],
            [-6.665, 33.715], [-6.658, 33.692]
          ]]
        }
      }
    ]
  };

  /* ── Watersheds ── */
  var WATERSHEDS_DATA = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Bassin versant de l'Oued Bou Regreg",
          "main_river": "Oued Bou Regreg",
          "area_km2": 9600,
          "avg_rainfall_mm": 420,
          "runoff_coefficient": 0.32,
          "altitude_max_m": 1624,
          "municipalities": "Rabat, Salé, Khémisset, Rommani"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.862, 34.055], [-6.720, 34.115], [-6.560, 34.062],
            [-6.420, 33.985], [-6.285, 33.915], [-6.115, 33.798],
            [-5.965, 33.682], [-5.820, 33.625], [-5.680, 33.598],
            [-5.562, 33.608], [-5.498, 33.648], [-5.512, 33.722],
            [-5.555, 33.800], [-5.628, 33.895], [-5.738, 33.972],
            [-5.862, 34.022], [-6.002, 34.062], [-6.135, 34.048],
            [-6.258, 34.005], [-6.378, 33.968], [-6.488, 33.945],
            [-6.588, 33.915], [-6.658, 33.852], [-6.698, 33.775],
            [-6.718, 33.705], [-6.752, 33.655], [-6.818, 33.642],
            [-6.868, 33.665], [-6.885, 33.728], [-6.878, 33.818],
            [-6.858, 33.922], [-6.862, 34.055]
          ]]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Bassin versant de l'Oued Sebou (aval)",
          "main_river": "Oued Sebou",
          "area_km2": 40000,
          "avg_rainfall_mm": 480,
          "runoff_coefficient": 0.28,
          "altitude_max_m": 2456,
          "municipalities": "Kénitra, Sidi Kacem, Fès, Meknès"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [-6.658, 34.355], [-6.418, 34.368], [-6.178, 34.325],
            [-5.938, 34.222], [-5.682, 34.135], [-5.445, 34.075],
            [-5.218, 34.025], [-5.028, 34.052], [-4.935, 34.158],
            [-4.892, 34.292], [-4.928, 34.425], [-5.078, 34.522],
            [-5.268, 34.595], [-5.488, 34.625], [-5.718, 34.618],
            [-5.938, 34.582], [-6.128, 34.535], [-6.308, 34.498],
            [-6.458, 34.472], [-6.578, 34.445], [-6.658, 34.410],
            [-6.658, 34.355]
          ]]
        }
      }
    ]
  };

  /* ══════════════════════════════════════════════
     LAYER CREATION HELPERS
     ══════════════════════════════════════════════ */

  function _riverPopup(f) {
    var p = f.properties;
    return '<div class="feature-popup">' +
      '<div class="popup-header">' +
        '<i class="fas fa-water"></i>' +
        '<div><h3>' + p.name + '</h3>' +
        (p.name_ar ? '<div class="popup-sub">' + p.name_ar + '</div>' : '') + '</div>' +
      '</div>' +
      '<div class="popup-body">' +
        _row('Longueur', p.length_km + ' km') +
        _row('Débit moyen', p.flow_rate_m3s + ' m³/s') +
        _row('Bassin', p.basin) +
        _row('Régime', p.regime) +
        _row('Exutoire', p.outlet) +
      '</div></div>';
  }

  function _damPointPopup(f) {
    var p = f.properties;
    var pct = p.current_level_pct;
    var fillColor = pct >= 70 ? '#2a9d8f' : pct >= 40 ? '#f4a261' : '#e63946';
    return '<div class="feature-popup">' +
      '<div class="popup-header" style="background:linear-gradient(135deg,#023e8a,#0077b6);">' +
        '<i class="fas fa-tint"></i>' +
        '<div><h3>' + p.name + '</h3><div class="popup-sub">(' + p.abbr + ')</div></div>' +
      '</div>' +
      '<div class="popup-body">' +
        _row('Rivière', p.river) +
        _row('Capacité', p.capacity_Mm3 + ' Mm³') +
        _row('Hauteur', p.height_m + ' m') +
        _row('Mise en service', p.year_built) +
        _row('Type', p.type) +
        _row('Usage', p.usage) +
        '<div class="popup-progress">' +
          '<div class="popup-progress-label"><span>Remplissage actuel</span><span style="color:' + fillColor + ';font-weight:700;">' + pct + '%</span></div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;background:' + fillColor + ';"></div></div>' +
        '</div>' +
      '</div></div>';
  }

  function _rainStationPopup(f) {
    var p = f.properties;
    var statusColor = p.status === 'Opérationnelle' ? '#2a9d8f' : '#e63946';
    return '<div class="feature-popup">' +
      '<div class="popup-header" style="background:linear-gradient(135deg,#023e8a,#48cae4);">' +
        '<i class="fas fa-cloud-rain"></i>' +
        '<div><h3>' + p.name + '</h3><div class="popup-sub">Code : ' + p.code + '</div></div>' +
      '</div>' +
      '<div class="popup-body">' +
        _row('Altitude', p.altitude_m + ' m') +
        _row('Précip. annuelle moy.', p.annual_rainfall_mm + ' mm') +
        _row('Dernière mesure', p.last_reading_mm + ' mm') +
        _row('Date', p.last_reading_date) +
        _row('Gestionnaire', p.operator) +
        '<span class="popup-tag" style="color:' + statusColor + ';border-color:' + statusColor + ';background:' + statusColor + '22;">' +
          '<i class="fas fa-circle" style="font-size:8px;"></i> ' + p.status + '</span>' +
      '</div></div>';
  }

  function _floodZonePopup(f) {
    var p = f.properties;
    var colorClass = p.risk_code === 'high' ? 'risk-high' : p.risk_code === 'medium' ? 'risk-med' : 'risk-low';
    var headerBg = p.risk_code === 'high'
      ? 'background:linear-gradient(135deg,#9d0208,#e63946);'
      : p.risk_code === 'medium'
        ? 'background:linear-gradient(135deg,#c77a28,#f4a261);'
        : 'background:linear-gradient(135deg,#1a6b62,#2a9d8f);';
    return '<div class="feature-popup">' +
      '<div class="popup-header" style="' + headerBg + '">' +
        '<i class="fas fa-exclamation-triangle"></i>' +
        '<div><h3>' + p.zone_name + '</h3></div>' +
      '</div>' +
      '<div class="popup-body">' +
        '<div class="popup-row"><span class="popup-key">Niveau de risque</span>' +
          '<span class="popup-val ' + colorClass + '">' + p.risk_level + '</span></div>' +
        _row('Superficie', p.area_km2 + ' km²') +
        _row('Population exposée', p.population_exposed.toLocaleString('fr-FR') + ' hab.') +
        _row('Profondeur estimée', p.flood_depth_m + ' m') +
        _row('Dernière inondation', p.last_flood_year) +
        _row('Récurrence', '1 / ' + p.recurrence_yr + ' ans') +
        '<div class="popup-row" style="flex-direction:column;align-items:flex-start;gap:4px;">' +
          '<span class="popup-key">Mesures d\'atténuation</span>' +
          '<span style="font-size:11px;color:#90c0d8;line-height:1.5;">' + p.mitigation_measures + '</span>' +
        '</div>' +
      '</div></div>';
  }

  function _watershedPopup(f) {
    var p = f.properties;
    return '<div class="feature-popup">' +
      '<div class="popup-header" style="background:linear-gradient(135deg,#023e8a,#0096c7);">' +
        '<i class="fas fa-draw-polygon"></i>' +
        '<div><h3>' + p.name + '</h3></div>' +
      '</div>' +
      '<div class="popup-body">' +
        _row('Rivière principale', p.main_river) +
        _row('Superficie', p.area_km2.toLocaleString('fr-FR') + ' km²') +
        _row('Précip. moyenne', p.avg_rainfall_mm + ' mm/an') +
        _row('Coeff. ruissellement', p.runoff_coefficient) +
        _row('Altitude max.', p.altitude_max_m + ' m') +
        _row('Communes', p.municipalities) +
      '</div></div>';
  }

  function _row(key, val) {
    return '<div class="popup-row"><span class="popup-key">' + key + '</span><span class="popup-val">' + val + '</span></div>';
  }

  /* ── Custom marker icons ── */
  function _damIcon() {
    return L.divIcon({
      className: '',
      html: '<div class="marker-div marker-dam marker-pulse"><i class="fas fa-tint"></i></div>',
      iconSize:   [36, 36],
      iconAnchor: [18, 18],
      popupAnchor:[0, -22]
    });
  }

  function _rainIcon(code) {
    return L.divIcon({
      className: '',
      html: '<div class="marker-div marker-rain" title="' + code + '"><i class="fas fa-cloud-rain"></i></div>',
      iconSize:   [32, 32],
      iconAnchor: [16, 16],
      popupAnchor:[0, -20]
    });
  }

  /* ══════════════════════════════════════════════
     BUILD LAYERS
     ══════════════════════════════════════════════ */

  /* Rivers */
  var riversLayer = L.geoJSON(RIVERS_DATA, {
    filter: function (f) { return f.geometry.type === 'LineString'; },
    style: function () {
      return { color: '#1e90ff', weight: 3.5, opacity: 0.9, dashArray: null };
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(_riverPopup(f), { maxWidth: 300 });
      layer.on('mouseover', function () { this.setStyle({ weight: 5, opacity: 1 }); });
      layer.on('mouseout',  function () { this.setStyle({ weight: 3.5, opacity: 0.9 }); });
    }
  });

  /* Dams — point + reservoir polygon */
  var damPointsLayer = L.geoJSON(DAMS_DATA, {
    filter: function (f) { return f.geometry.type === 'Point'; },
    pointToLayer: function (f, latlng) {
      return L.marker(latlng, { icon: _damIcon() });
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(_damPointPopup(f), { maxWidth: 300 });
    }
  });

  var reservoirLayer = L.geoJSON(DAMS_DATA, {
    filter: function (f) { return f.geometry.type === 'Polygon'; },
    style: function () {
      return {
        color: '#0096c7', weight: 2, opacity: 0.9,
        fillColor: '#00b4d8', fillOpacity: 0.35
      };
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup('<div class="feature-popup"><div class="popup-header" style="background:linear-gradient(135deg,#023e8a,#0077b6);"><i class="fas fa-tint"></i><div><h3>Réservoir SMBA</h3></div></div><div class="popup-body">' + _row('Surface', '38 km²') + _row('Volume nominal', '730 Mm³') + _row('Taux de remplissage', '68%') + '</div></div>', { maxWidth: 280 });
    }
  });

  var damsLayer = L.layerGroup([reservoirLayer, damPointsLayer]);

  /* Rain stations */
  var rainStationsLayer = L.geoJSON(RAIN_STATIONS_DATA, {
    pointToLayer: function (f, latlng) {
      return L.marker(latlng, { icon: _rainIcon(f.properties.code) });
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(_rainStationPopup(f), { maxWidth: 300 });
    }
  });

  /* Watersheds */
  var watershedsLayer = L.geoJSON(WATERSHEDS_DATA, {
    style: function () {
      return {
        color: '#0077b6', weight: 2, opacity: 0.8,
        fillColor: '#0077b6', fillOpacity: 0.06,
        dashArray: '8 4'
      };
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(_watershedPopup(f), { maxWidth: 300 });
      layer.on('mouseover', function () { this.setStyle({ fillOpacity: 0.12, weight: 3 }); });
      layer.on('mouseout',  function () { this.setStyle({ fillOpacity: 0.06, weight: 2 }); });
    }
  });

  /* Flood zones — separated by risk level */
  function _buildFloodLayer(code) {
    var styleMap = {
      high:   { color: '#e63946', fillColor: '#e63946', fillOpacity: 0.40, weight: 2 },
      medium: { color: '#f4a261', fillColor: '#f4a261', fillOpacity: 0.35, weight: 2 },
      low:    { color: '#2a9d8f', fillColor: '#2a9d8f', fillOpacity: 0.30, weight: 1.5 }
    };
    return L.geoJSON(FLOOD_ZONES_DATA, {
      filter: function (f) { return f.properties.risk_code === code; },
      style: function () { return styleMap[code]; },
      onEachFeature: function (f, layer) {
        layer.bindPopup(_floodZonePopup(f), { maxWidth: 320 });
        layer.on('mouseover', function () {
          this.setStyle({ fillOpacity: styleMap[code].fillOpacity + 0.15, weight: 3 });
        });
        layer.on('mouseout', function () {
          this.setStyle(styleMap[code]);
        });
      }
    });
  }

  var floodHighLayer   = _buildFloodLayer('high');
  var floodMedLayer    = _buildFloodLayer('medium');
  var floodLowLayer    = _buildFloodLayer('low');

  /* ══════════════════════════════════════════════
     ADD LAYERS TO MAP (default visible)
     ══════════════════════════════════════════════ */
  var map = window.AppMap.map;

  watershedsLayer.addTo(map);   // bottom
  floodLowLayer.addTo(map);
  floodMedLayer.addTo(map);
  floodHighLayer.addTo(map);
  riversLayer.addTo(map);
  damsLayer.addTo(map);
  rainStationsLayer.addTo(map); // top

  /* ── Export ── */
  window.AppLayers = {
    rivers:        riversLayer,
    dams:          damsLayer,
    rainStations:  rainStationsLayer,
    watersheds:    watershedsLayer,
    floodHigh:     floodHighLayer,
    floodMed:      floodMedLayer,
    floodLow:      floodLowLayer
  };

  /* ── Raw data export (for external GeoJSON files) ── */
  window.AppData = {
    rivers:       RIVERS_DATA,
    dams:         DAMS_DATA,
    rainStations: RAIN_STATIONS_DATA,
    floodZones:   FLOOD_ZONES_DATA,
    watersheds:   WATERSHEDS_DATA
  };

})();
