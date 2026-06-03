/**
 * charts.js — Chart.js statistical visualizations
 * Initialized lazily when the stats panel is first opened.
 * Called via window.AppCharts()
 */
(function () {
  'use strict';

  /* ── Shared Chart.js defaults ── */
  Chart.defaults.color            = '#90c0d8';
  Chart.defaults.font.family      = "'Inter', system-ui, sans-serif";
  Chart.defaults.font.size        = 11;
  Chart.defaults.plugins.legend.labels.boxWidth     = 12;
  Chart.defaults.plugins.legend.labels.padding      = 10;
  Chart.defaults.plugins.tooltip.backgroundColor    = '#112233';
  Chart.defaults.plugins.tooltip.borderColor        = 'rgba(0,180,216,.3)';
  Chart.defaults.plugins.tooltip.borderWidth        = 1;
  Chart.defaults.plugins.tooltip.titleColor         = '#00b4d8';
  Chart.defaults.plugins.tooltip.bodyColor          = '#e8f4f8';
  Chart.defaults.plugins.tooltip.padding            = 10;
  Chart.defaults.plugins.tooltip.cornerRadius       = 8;

  var GRID_COLOR = 'rgba(0,180,216,.08)';

  /* ══════════════════════════════════════════════
     1. MONTHLY RAINFALL BAR CHART
     ══════════════════════════════════════════════ */
  function initRainfallChart() {
    var ctx = document.getElementById('chart-rainfall');
    if (!ctx) return;

    var months = ['Jan','Fév','Mar','Avr','Mai','Jui','Jul','Aoû','Sep','Oct','Nov','Déc'];

    /* Average monthly rainfall (mm) — Rabat station, multi-year mean */
    var rabatData   = [72, 64, 55, 42, 22,  5,  1,  2, 12, 42, 68, 75];
    var kenitData   = [65, 58, 48, 38, 18,  3,  0,  1,  9, 38, 61, 68];
    var khemData    = [52, 46, 40, 30, 14,  2,  0,  1,  7, 28, 50, 56];

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Rabat-Agdal',
            data: rabatData,
            backgroundColor: 'rgba(0,150,199,.75)',
            borderColor:     '#0096c7',
            borderWidth: 1,
            borderRadius: 3
          },
          {
            label: 'Kénitra Port',
            data: kenitData,
            backgroundColor: 'rgba(72,202,228,.6)',
            borderColor:     '#48cae4',
            borderWidth: 1,
            borderRadius: 3
          },
          {
            label: 'Khémisset',
            data: khemData,
            backgroundColor: 'rgba(0,77,130,.7)',
            borderColor:     '#004d82',
            borderWidth: 1,
            borderRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'start' },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ': ' + ctx.parsed.y + ' mm';
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: GRID_COLOR },
            ticks: { color: '#5a8099' }
          },
          y: {
            grid: { color: GRID_COLOR },
            ticks: {
              color: '#5a8099',
              callback: function (v) { return v + ' mm'; }
            },
            beginAtZero: true
          }
        }
      }
    });
  }

  /* ══════════════════════════════════════════════
     2. FLOOD RISK ZONE DISTRIBUTION PIE CHART
     ══════════════════════════════════════════════ */
  function initRiskChart() {
    var ctx = document.getElementById('chart-risk');
    if (!ctx) return;

    /* Areas in km² from our GeoJSON data */
    var highArea   = 48.6 + 62.4;           /* 111  km² */
    var medArea    = 124.8 + 88.2;           /* 213  km² */
    var lowArea    = 523.0;                  /* 523  km² */
    var total      = highArea + medArea + lowArea;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Risque élevé', 'Risque moyen', 'Risque faible'],
        datasets: [{
          data: [highArea, medArea, lowArea],
          backgroundColor: [
            'rgba(230,57,70,.80)',
            'rgba(244,162,97,.80)',
            'rgba(42,157,143,.80)'
          ],
          borderColor: ['#e63946','#f4a261','#2a9d8f'],
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                var pct = (ctx.parsed / total * 100).toFixed(1);
                return ctx.label + ': ' + ctx.parsed + ' km² (' + pct + '%)';
              }
            }
          }
        }
      }
    });
  }

  /* ══════════════════════════════════════════════
     3. DAM WATER LEVEL LINE CHART
     ══════════════════════════════════════════════ */
  function initLevelChart() {
    var ctx = document.getElementById('chart-level');
    if (!ctx) return;

    var months = ['Jan','Fév','Mar','Avr','Mai','Jui','Jul','Aoû','Sep','Oct','Nov','Déc'];

    /* Barrage SMBA — taux de remplissage mensuel 2024 (%) */
    var smba2024    = [82, 85, 88, 84, 78, 72, 65, 58, 55, 60, 66, 68];
    /* Long-term average */
    var smbaAvg     = [76, 79, 80, 76, 70, 63, 56, 50, 48, 54, 62, 70];

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: '2024',
            data: smba2024,
            borderColor: '#00b4d8',
            backgroundColor: 'rgba(0,180,216,.12)',
            borderWidth: 2.5,
            pointBackgroundColor: '#00b4d8',
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Moy. 2000-2023',
            data: smbaAvg,
            borderColor: '#0077b6',
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderDash: [6, 3],
            pointRadius: 2,
            pointHoverRadius: 4,
            fill: false,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'start' },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ': ' + ctx.parsed.y + ' %';
              }
            }
          },
          annotation: {}
        },
        scales: {
          x: {
            grid: { color: GRID_COLOR },
            ticks: { color: '#5a8099' }
          },
          y: {
            grid: { color: GRID_COLOR },
            ticks: {
              color: '#5a8099',
              callback: function (v) { return v + '%'; }
            },
            min: 30,
            max: 100,
            title: { display: false }
          }
        }
      }
    });
  }

  /* ══════════════════════════════════════════════
     PUBLIC INIT FUNCTION — called by controls.js
     ══════════════════════════════════════════════ */
  window.AppCharts = function () {
    initRainfallChart();
    initRiskChart();
    initLevelChart();
  };

})();
