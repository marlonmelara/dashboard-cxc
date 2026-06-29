document.addEventListener("DOMContentLoaded", () => {
  // ─── Demo Data ───────────────────────────────────────────────
  const lineas = [
    {
      id: "quimicos",
      nombre: "Productos Químicos",
      saldo: 5250000000,
      pctTotal: 42.0,
      pmcReal: 45,
      pmcMeta: 35,
      rotacion: 8.1,
      clientes: 312,
      concentracion: "Media",
      aging: [45, 25, 16, 14],
    },
    {
      id: "ingenieria",
      nombre: "Ingeniería & Construcción",
      saldo: 3750000000,
      pctTotal: 30.0,
      pmcReal: 52,
      pmcMeta: 40,
      rotacion: 6.9,
      clientes: 284,
      concentracion: "Alta",
      aging: [42, 23, 18, 17],
    },
    {
      id: "otros",
      nombre: "Otros Ingresos",
      saldo: 3500000000,
      pctTotal: 28.0,
      pmcReal: 38,
      pmcMeta: 35,
      rotacion: 9.5,
      clientes: 251,
      concentracion: "Baja",
      aging: [48, 27, 14, 11],
    },
  ];

  const totalSaldo = lineas.reduce((s, l) => s + l.saldo, 0);

  const agingBuckets = [
    {
      rango: "0–30 días",
      saldo: 5625000000,
      pct: 45.0,
      clientes: 512,
      top3: ["Minera Escondida", "Codelco", "Copec"],
      color: "#059669",
    },
    {
      rango: "31–60 días",
      saldo: 3125000000,
      pct: 25.0,
      clientes: 234,
      top3: ["Latam Airlines", "Falabella", "Cencosud"],
      color: "#d97706",
    },
    {
      rango: "61–90 días",
      saldo: 2000000000,
      pct: 16.0,
      clientes: 87,
      top3: ["Walmart Chile", "Sodimac", "SMU"],
      color: "#ea580c",
    },
    {
      rango: "90+ días",
      saldo: 1750000000,
      pct: 14.0,
      clientes: 42,
      top3: ["SQM", "Ripley", "Enjoy"],
      color: "#dc2626",
    },
  ];

  const topClientes = [
    {
      nombre: "Minera Escondida",
      linea: "quimicos",
      saldo: 890000000,
      pctTotal: 7.1,
      antiguedad: 32,
      estado: "success",
    },
    {
      nombre: "Codelco",
      linea: "quimicos",
      saldo: 765000000,
      pctTotal: 6.1,
      antiguedad: 28,
      estado: "success",
    },
    {
      nombre: "Latam Airlines",
      linea: "ingenieria",
      saldo: 620000000,
      pctTotal: 5.0,
      antiguedad: 52,
      estado: "warning",
    },
    {
      nombre: "Walmart Chile",
      linea: "otros",
      saldo: 540000000,
      pctTotal: 4.3,
      antiguedad: 41,
      estado: "warning",
    },
    {
      nombre: "Cencosud",
      linea: "quimicos",
      saldo: 485000000,
      pctTotal: 3.9,
      antiguedad: 38,
      estado: "success",
    },
  ];

  const criticos = [
    {
      nombre: "Constructora del Sur",
      linea: "ingenieria",
      saldo: 320000000,
      dias: 95,
      ejecutivo: "María Soto",
      accion: "Cobranza judicial",
      riesgo: "rojo",
    },
    {
      nombre: "Transportes del Norte",
      linea: "ingenieria",
      saldo: 215000000,
      dias: 82,
      ejecutivo: "Carlos Muñoz",
      accion: "Suspender servicios",
      riesgo: "rojo",
    },
    {
      nombre: "Distribuidora Comercial Ltda.",
      linea: "otros",
      saldo: 178000000,
      dias: 74,
      ejecutivo: "Ana García",
      accion: "Cobranza judicial",
      riesgo: "rojo",
    },
    {
      nombre: "Inversiones Patagonia",
      linea: "otros",
      saldo: 145000000,
      dias: 68,
      ejecutivo: "Pedro Ruiz",
      accion: "Gestión de cobro",
      riesgo: "naranja",
    },
    {
      nombre: "Construcciones del Valle",
      linea: "ingenieria",
      saldo: 98000000,
      dias: 63,
      ejecutivo: "María Soto",
      accion: "Gestión de cobro",
      riesgo: "naranja",
    },
  ];

  // ─── Utility ─────────────────────────────────────────────────
  const fmt = (n) => {
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(1) + " MM";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(0) + " MM";
    return "$" + n.toLocaleString("es-CL");
  };

  const fmtLarge = (n) => "$" + Math.round(n / 1e6).toLocaleString("es-CL") + " MM";

  const badgeClass = (estado) => {
    if (estado === "success") return "badge-success";
    if (estado === "warning") return "badge-warning";
    if (estado === "rojo" || estado === "danger") return "badge-danger";
    if (estado === "naranja") return "badge-orange";
    return "badge-primary";
  };

  // ─── KPI Cards ──────────────────────────────────────────────
  const kpiData = [
    {
      label: "Saldo Total",
      value: fmtLarge(totalSaldo),
      state: "primary",
      icon: "M3 3v18h18M7 14l3-3 3 3 5-5M18 9h.01",
      meta: "▲ +2.3% vs mes anterior",
      trend: "up",
    },
    {
      label: "Clientes Activos",
      value: "847",
      unit: "clientes",
      state: "success",
      icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
      meta: "▲ +12 vs mes anterior",
      trend: "up",
    },
    {
      label: "PMC Promedio",
      value: "48",
      unit: "días",
      state: "warning",
      icon: "M12 2L15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      meta: "Meta: 35 días · ▲ 13 días",
      trend: "down",
    },
    {
      label: "Rotación Cartera",
      value: "7.6",
      unit: "veces",
      state: "primary",
      icon: "M21 12a9 9 0 1 1-9-9M21 3v6h-6",
      meta: "▲ +0.4 vs trimestre anterior",
      trend: "up",
    },
    {
      label: "Concentración Top 5",
      value: "38",
      unit: "%",
      state: "warning",
      icon: "M2 20h20M6 16V8m4 8v-4m4 4v-6m4 6v-2",
      meta: "▲ 2 pp vs mes anterior",
      trend: "down",
    },
    {
      label: "Saldo Vencido (>60d)",
      value: fmtLarge(3750000000),
      state: "danger",
      icon: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83",
      meta: "▼ -5.1% vs mes anterior",
      trend: "down",
    },
  ];

  const kpiGrid = document.getElementById("kpiGrid");
  kpiData.forEach((k) => {
    const card = document.createElement("div");
    card.className = "kpi-card";
    card.dataset.state = k.state;
    card.innerHTML = `
      <div class="kpi-head">
        <div>
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-value">${k.value}${k.unit ? `<span class="unit">${k.unit}</span>` : ""}</div>
        </div>
        <div class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${k.icon}"/></svg></div>
      </div>
      <div class="kpi-meta">
        <span class="trend ${k.trend}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="${k.trend === "up" ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}"/></svg>
          ${k.meta}
        </span>
      </div>
      <div class="mini-bars">
        <span style="width:45%;background:#059669"></span>
        <span style="width:25%;background:#d97706"></span>
        <span style="width:16%;background:#ea580c"></span>
        <span style="width:14%;background:#dc2626"></span>
      </div>
      <div class="mini-bars-legend">
        <span style="--c:#059669">0–30</span>
        <span style="--c:#d97706">31–60</span>
        <span style="--c:#ea580c">61–90</span>
        <span style="--c:#dc2626">90+</span>
      </div>
    `;
    kpiGrid.appendChild(card);
  });

  // ─── Donut Chart ────────────────────────────────────────────
  const donutCtx = document.getElementById("donutChart").getContext("2d");
  const donutColors = ["#1e3a5f", "#0ea5e9", "#7c3aed"];
  const donutData = lineas.map((l) => l.saldo);

  new Chart(donutCtx, {
    type: "doughnut",
    data: {
      labels: lineas.map((l) => l.nombre),
      datasets: [
        {
          data: donutData,
          backgroundColor: donutColors,
          borderWidth: 0,
          hoverOffset: 2,
        },
      ],
    },
    options: {
      cutout: "72%",
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const val = ctx.parsed;
              const pct = ((val / totalSaldo) * 100).toFixed(1);
              return ` ${fmtLarge(val)} (${pct}%)`;
            },
          },
        },
      },
      animation: { animateRotate: true },
    },
  });

  document.getElementById("donutTotal").textContent = fmtLarge(totalSaldo);

  const legendEl = document.getElementById("donutLegend");
  lineas.forEach((l, i) => {
    const item = document.createElement("div");
    item.className = "donut-legend-item";
    item.innerHTML = `
      <span class="legend-color" style="background:${donutColors[i]}"></span>
      <div class="legend-info">
        <div class="name">${l.nombre}</div>
        <div class="sub">${l.clientes} clientes</div>
      </div>
      <span class="legend-value">${fmtLarge(l.saldo)}</span>
    `;
    legendEl.appendChild(item);
  });

  // ─── Stacked Bar Chart ──────────────────────────────────────
  const stackedCtx = document.getElementById("stackedChart").getContext("2d");
  const agingLabels = ["0–30 días", "31–60 días", "61–90 días", "90+ días"];
  const agingColors = ["#059669", "#d97706", "#ea580c", "#dc2626"];

  const calcAging = (saldo, pcts) => pcts.map((p) => Math.round((saldo * p) / 100));

  new Chart(stackedCtx, {
    type: "bar",
    data: {
      labels: lineas.map((l) => l.nombre),
      datasets: agingLabels.map((label, i) => ({
        label,
        data: lineas.map((l) => calcAging(l.saldo, l.aging)[i]),
        backgroundColor: agingColors[i],
        borderRadius: 2,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { font: { family: "Manrope", weight: "600", size: 11 }, color: "#64748b" },
        },
        y: {
          stacked: true,
          grid: { color: "#e6ebf2" },
          ticks: {
            font: { family: "Space Grotesk", size: 11 },
            color: "#64748b",
            callback: (v) => "$" + (v / 1e6).toFixed(0) + "M",
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtLarge(ctx.parsed.y)}`,
          },
        },
      },
    },
  });

  // ─── Comparativo Table ──────────────────────────────────────
  const bodyComp = document.getElementById("bodyComparativo");
  const cumplimiento = (real, meta) => Math.min(Math.round((meta / real) * 100), 100);

  lineas.forEach((l) => {
    const cumpl = cumplimiento(l.pmcReal, l.pmcMeta);
    const cumplClass = cumpl >= 90 ? "success" : cumpl >= 70 ? "warning" : "danger";
    const tr = document.createElement("tr");
    const agingPcts = l.aging;
    tr.innerHTML = `
      <td><span class="linea-tag ${l.id}">${l.nombre}</span></td>
      <td class="numeric">${fmtLarge(l.saldo)}</td>
      <td class="numeric">${l.pctTotal.toFixed(1)}%</td>
      <td class="numeric">${l.pmcReal}</td>
      <td class="numeric">${l.pmcMeta}</td>
      <td class="center">
        <div class="progress"><div class="progress-fill ${cumplClass}" style="width:${cumpl}%"></div></div>
        ${cumpl}%
      </td>
      <td class="numeric">${l.rotacion.toFixed(1)}</td>
      <td class="numeric">${agingPcts[0]}%</td>
      <td class="numeric">${agingPcts[1]}%</td>
      <td class="numeric">${agingPcts[2]}%</td>
      <td class="numeric">${agingPcts[3]}%</td>
      <td class="numeric">${l.clientes}</td>
      <td class="numeric"><span class="badge ${badgeClass(l.concentracion === "Alta" ? "warning" : l.concentracion === "Media" ? "warning" : "success")}">${l.concentracion}</span></td>
    `;
    bodyComp.appendChild(tr);
  });

  // ─── Aging Table ────────────────────────────────────────────
  const bodyAging = document.getElementById("bodyAging");
  agingBuckets.forEach((b, i) => {
    const tr = document.createElement("tr");
    if (i === 3) tr.className = "aging-row-90plus";
    tr.innerHTML = `
      <td><strong>${b.rango}</strong></td>
      <td class="numeric">${fmtLarge(b.saldo)}</td>
      <td class="numeric">${b.pct.toFixed(1)}%</td>
      <td class="center">${b.clientes}</td>
      <td>${b.top3.join(", ")}</td>
    `;
    bodyAging.appendChild(tr);
  });

  // ─── Top 5 Table ────────────────────────────────────────────
  const bodyTop5 = document.getElementById("bodyTop5");
  topClientes.forEach((c) => {
    const linea = lineas.find((l) => l.id === c.linea);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><div class="client-name"><span class="name">${c.nombre}</span></div></td>
      <td><span class="linea-tag ${c.linea}">${linea.nombre}</span></td>
      <td class="numeric">${fmtLarge(c.saldo)}</td>
      <td class="numeric">${c.pctTotal.toFixed(1)}%</td>
      <td class="numeric">${c.antiguedad}</td>
      <td class="center"><span class="badge ${badgeClass(c.estado)}">${c.estado === "success" ? "Saludable" : "En riesgo"}</span></td>
    `;
    bodyTop5.appendChild(tr);
  });

  // ─── Critical Clients Table ─────────────────────────────────
  const bodyCriticos = document.getElementById("bodyCriticos");
  criticos.forEach((c) => {
    const linea = lineas.find((l) => l.id === c.linea);
    const tr = document.createElement("tr");
    tr.className = "row-critical";
    const accionClass = c.accion.includes("Cobranza judicial")
      ? "legal"
      : c.accion.includes("Suspender")
        ? "suspend"
        : "collect";
    tr.innerHTML = `
      <td><div class="client-name"><span class="name">${c.nombre}</span></div></td>
      <td><span class="linea-tag ${c.linea}">${linea.nombre}</span></td>
      <td class="numeric">${fmtLarge(c.saldo)}</td>
      <td class="numeric">${c.dias}</td>
      <td>${c.ejecutivo}</td>
      <td><span class="action-tag ${accionClass}">${c.accion}</span></td>
      <td class="center"><span class="badge ${badgeClass(c.riesgo)}">${c.riesgo === "rojo" ? "Crítico" : "Alto"}</span></td>
    `;
    bodyCriticos.appendChild(tr);
  });

  // ─── Badge count ────────────────────────────────────────────
  document.getElementById("criticosCount").textContent = criticos.length;

  // ─── Toast demo ─────────────────────────────────────────────
  const toast = document.createElement("div");
  toast.className = "toast success";
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    Dashboard cargado con datos demo · Noviembre 2024
  `;
  document.getElementById("toastContainer").appendChild(toast);
  setTimeout(() => {
    toast.classList.add("removing");
  }, 4000);
});
