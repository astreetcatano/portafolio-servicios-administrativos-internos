// 1. DATOS DE LAS 4 FICHAS TÉCNICAS DEL PORTAFOLIO (EXIGENCIA SENA)
const servicesData = [
  {
    code: 'SER-ADM-01',
    line: 'Línea 1 • Aprovisionamiento',
    title: 'Gestión Estratégica de Compras y Suministros (Método PEPS)',
    targetArea: 'Cocina y Plancha',
    badgeColor: 'orange',
    ansTime: 'Miércoles y Sábados (antes de apertura)',
    budgetCenter: 'CC-01 Producción y Materias Primas',
    description: 'Asegura la disponibilidad oportuna de materias primas frescas, congelados, bebidas y empaques sin generar sobrecostos ni mermas por vencimiento.',
    includes: [
      'Planificación de compras los días martes y viernes (Plaza Minorista, Coca-Cola, Postobón).',
      'Inspección de calidad en recepción: temperatura de carnes (< 4 °C), caducidad y sellado.',
      'Organización física en bodega y congeladores aplicando estrictamente rotación PEPS.',
      'Dotación de elementos de protección personal (EPP) y suministros de empaque antes de 4:00 p.m.'
    ],
    excludes: [
      'Preparación o porcionado directo de alimentos en plancha.',
      'Compras personales de funcionarios no autorizadas en caja menor.'
    ],
    inputs: [
      'FOR-ADM-01: Solicitud de Requisición de Insumos.',
      'Bitácora de stock mínimo de turno.'
    ],
    steps: [
      '1. Consolidación de faltantes (Mar/Vie)',
      '2. Cotización y Orden de Compra',
      '3. Recepción y control térmico (< 4 °C)',
      '4. Almacenamiento PEPS en bodega'
    ],
    outputs: 'Insumos verificados en bodega + Lista de Chequeo de Recepción (FOR-OPE-02) firmada.',
    channel: 'WhatsApp Corporativo «Soporte Administrativo La Cucha» / Briefing 4:00 p.m.',
    svgIcon: `<svg viewBox="0 0 64 64" class="w-12 h-12" fill="none"><rect width="64" height="64" rx="16" fill="#FFF7ED"/><path d="M18 24h28l-3 22H21l-3-22z" fill="#F97316" stroke="#1E293B" stroke-width="2.5"/><path d="M24 24v-4a8 8 0 0116 0v4" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="44" r="9" fill="#16A34A" stroke="#1E293B" stroke-width="2"/><path d="M40.5 44l2.5 2.5 4.5-4.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    code: 'SER-ADM-02',
    line: 'Línea 2 • Trazabilidad y Archivo',
    title: 'Gestión Documental, Archivo Operativo y Registro Fiscal',
    targetArea: 'Caja y Administración',
    badgeColor: 'amber',
    ansTime: 'Máximo 30 minutos (papelería) / Custodia continua',
    budgetCenter: 'CC-02 Administración y Cumplimiento Legal',
    description: 'Garantiza la trazabilidad legal, contable, sanitaria y fiscal de todas las operaciones de La Cucha bajo la Ley 594 de 2000 y la GTC 185.',
    includes: [
      'Archivo físico y digital (Cero Papel) de facturas, remisiones y transferencias Bancolombia/Nequi.',
      'Control y suministro de talonarios de comanda numerados y rollos de papel térmico.',
      'Custodia de planillas diarias de control de temperatura BPM, fumigación y carnés INVIMA.'
    ],
    excludes: [
      'Declaraciones tributarias externas firmadas por contador público titulado.',
      'Modificación retroactiva de comandas cerradas sin autorización gerencial.'
    ],
    inputs: [
      'Facturas de proveedores firmadas en recepción.',
      'Planillas de control térmico (4:00 p.m. y 10:00 p.m.).',
      'Solicitud de talonarios agotados.'
    ],
    steps: [
      '1. Recepción y verificación de soporte',
      '2. Digitalización y codificación GTC 185',
      '3. Clasificación por serie documental',
      '4. Archivo físico y respaldo en nube'
    ],
    outputs: 'Expediente contable/sanitario organizado y talonarios numerados entregados a caja.',
    channel: 'Extensión Interna Cocina-Caja / Entrega presencial en oficina administrativa.',
    svgIcon: `<svg viewBox="0 0 64 64" class="w-12 h-12" fill="none"><rect width="64" height="64" rx="16" fill="#FEFCE8"/><rect x="18" y="14" width="24" height="34" rx="4" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/><path d="M24 23h12M24 30h12M24 37h7" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="44" r="9" fill="#F97316" stroke="#1E293B" stroke-width="2"/><path d="M44 40v8M40 44h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    code: 'SER-ADM-03',
    line: 'Línea 3 • Continuidad Operativa',
    title: 'Mantenimiento e Infraestructura de Planta',
    targetArea: 'Planta y Cocina',
    badgeColor: 'green',
    ansTime: 'Emergencia: Máx 2 horas / Preventivo: Mensual',
    budgetCenter: 'CC-03 Mantenimiento Locativo e Industrial',
    description: 'Preserva la continuidad de la producción gastronómica asegurando el funcionamiento óptimo de equipos industriales e instalaciones del local.',
    includes: [
      'Mantenimiento preventivo mensual de planchas a gas, freidoras, congeladores y extractores.',
      'Atención correctiva de emergencia ante fallas de cocción, refrigeración o fugas de gas.',
      'Mantenimiento locativo: luminarias, fontanería de lavamanos, pintura y mobiliario de salón.'
    ],
    excludes: [
      'Limpieza rutinaria diaria de planchas y utensilios al cierre de turno (responsabilidad de Cocina).',
      'Reparación de dispositivos celulares personales de los funcionarios.'
    ],
    inputs: [
      'FOR-MAN-04: Orden de Solicitud de Mantenimiento.',
      'Evidencia fotográfica/video de la falla en WhatsApp Corporativo.'
    ],
    steps: [
      '1. Reporte inmediato en canal oficial',
      '2. Diagnóstico de criticidad (Emergencia/Prev)',
      '3. Intervención técnico aliado autorizado',
      '4. Prueba operativa y firma de recibido'
    ],
    outputs: 'Equipo o instalación operativa y Orden de Mantenimiento (FOR-MAN-04) cerrada.',
    channel: 'WhatsApp Business Corporativo (Prioridad Alta) / Extensión interna.',
    svgIcon: `<svg viewBox="0 0 64 64" class="w-12 h-12" fill="none"><rect width="64" height="64" rx="16" fill="#F0FDF4"/><path d="M38 18a10 10 0 00-9.5 13.1L18 41.6a3 3 0 004.2 4.2l10.5-10.5A10 10 0 0045.8 25.8l-5.3 5.3-4.2-4.2 5.3-5.3A10 10 0 0038 18z" fill="#16A34A" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/></svg>`
  },
  {
    code: 'SER-ADM-04',
    line: 'Línea 4 • Finanzas y Proveedores',
    title: 'Gestión de Proveedores, Tesorería y Pagos a Crédito',
    targetArea: 'Caja y Administración',
    badgeColor: 'red',
    ansTime: 'Base Caja: Diario 4:00 p.m. / Pagos: Lunes < 5:00 p.m.',
    budgetCenter: 'CC-04 Tesorería, Caja Menor y Cartera',
    description: 'Administra las relaciones financieras con distribuidores aliados de Medellín y asegura la liquidez diaria de caja y fondo de emergencias.',
    includes: [
      'Entrega diaria de base de cambio inicial en efectivo ($150.000) a Caja Principal a las 4:00 p.m.',
      'Gestión de créditos comerciales a 8 y 15 días con embotelladoras y desechables.',
      'Conciliación de cuentas por pagar los lunes y activación de caja menor (Petty Cash) en contingencias.'
    ],
    excludes: [
      'Préstamos personales o adelantos de nómina sin autorización de Gerencia General.',
      'Desembolsos sin factura o soporte equivalente.'
    ],
    inputs: [
      'FOR-TES-03: Formato de Arqueo Diario de Caja y Vales.',
      'Facturas originales radicadas con firma de recibido.'
    ],
    steps: [
      '1. Apertura con base de $150.000 (4:00 p.m.)',
      '2. Cierre y arqueo digital/efectivo nocturno',
      '3. Conciliación semanal de facturas (Lunes)',
      '4. Transferencia bancaria y paz y salvo'
    ],
    outputs: 'Base de caja disponible, arqueo cuadrado y comprobantes de pago a proveedores.',
    channel: 'Presencial en Caja (4:00 p.m.) / Correo y WhatsApp Administrativo.',
    svgIcon: `<svg viewBox="0 0 64 64" class="w-12 h-12" fill="none"><rect width="64" height="64" rx="16" fill="#FEF2F2"/><rect x="14" y="20" width="36" height="24" rx="5" fill="#DC2626" stroke="#1E293B" stroke-width="2.5"/><circle cx="32" cy="32" r="6" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><path d="M20 26h2M42 38h2" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`
  }
];

// 2. DATOS MATRIZ ANS (DEL MANUAL)
const ansData = [
  { category: 'Suministros de Empaque', req: 'Entrega de cajas, bolsas, vasos y servilletas', area: 'Caja y Servicio', priority: 'Alta', time: 'Inmediato en apertura (antes de 4:00 p.m.)' },
  { category: 'Despacho Interno Cocina', req: 'Entrega de pedido listo desde cocina a caja/domicilios', area: 'Cocina → Caja', priority: 'Alta', time: 'Inmediato (< 3 minutos)' },
  { category: 'Mantenimiento Técnico', req: 'Reparación por falla en freidora, plancha o gas', area: 'Operaciones / Cocina', priority: 'Alta', time: 'Máximo 2 horas tras reporte en WhatsApp' },
  { category: 'Tesorería y Base de Caja', req: 'Fondo de cambio inicial en efectivo ($150.000)', area: 'Caja Principal', priority: 'Media', time: 'Diario a las 4:00 p.m.' },
  { category: 'Papelería y Facturación', req: 'Libretas de comanda numeradas y rollos térmicos', area: 'Caja y Meseros', priority: 'Media', time: 'Máximo 30 minutos tras la solicitud' },
  { category: 'Materia Prima Fresca', req: 'Despacho de carnes, vegetales y papas congeladas', area: 'Cocina y Plancha', priority: 'Programada', time: 'Previo a la jornada (miércoles y sábados)' },
  { category: 'Gestión de Proveedores', req: 'Radicación de facturas y pago de crédito semanal', area: 'Administración', priority: 'Programada', time: 'Semanal (todos los lunes antes de 5:00 p.m.)' }
];

// 3. RENDERIZAR TARJETAS DE SERVICIOS
function renderServices(list) {
  const grid = document.getElementById('services-grid');
  if (list.length === 0) {
    grid.innerHTML = `<div class="col-span-2 text-center py-12 bg-white rounded-3xl border border-slate-200 text-slate-500 text-sm">No se encontraron servicios con ese criterio de búsqueda.</div>`;
    return;
  }
  
  grid.innerHTML = list.map(srv => {
    const colorMap = {
      orange: 'border-orange-200 hover:border-orange-400 bg-orange-50 text-orange-700',
      amber: 'border-amber-200 hover:border-amber-400 bg-amber-50 text-amber-800',
      green: 'border-green-200 hover:border-green-400 bg-green-50 text-green-700',
      red: 'border-red-200 hover:border-red-400 bg-red-50 text-red-700'
    };
    const badgeClass = colorMap[srv.badgeColor];
    
    return `
                <article class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-card hover:shadow-soft transition-all flex flex-col justify-between group">
                    <div class="space-y-4">
                        <div class="flex items-start justify-between gap-4">
                            <div class="flex items-center gap-3.5">
                                ${srv.svgIcon}
                                <div>
                                    <span class="text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full border ${badgeClass}">${srv.code}</span>
                                    <p class="text-xs font-semibold text-slate-500 mt-1">${srv.line}</p>
                                </div>
                            </div>
                            <span class="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700">${srv.targetArea}</span>
                        </div>

                        <h3 class="font-display text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors">
                            ${srv.title}
                        </h3>

                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            ${srv.description}
                        </p>

                        <!-- Mini Flujograma Visual del Proceso -->
                        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">Flujo del Trámite (Proceso)</span>
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px] font-semibold text-slate-700">
                                ${srv.steps.map(st => `<div class="bg-white p-2 rounded-lg border border-slate-200 text-center leading-tight">${st}</div>`).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div class="text-xs">
                            <span class="text-slate-400 block">Tiempo ANS:</span>
                            <span class="font-bold text-slate-800">${srv.ansTime}</span>
                        </div>
                        <button onclick="openServiceModal('${srv.code}')" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5">
                            Ver Ficha Técnica
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
                        </button>
                    </div>
                </article>`;
  }).join('');
}

function filterServices() {
  const query = document.getElementById('service-search').value.toLowerCase();
  const area = document.getElementById('service-area-filter').value;
  const filtered = servicesData.filter(s => {
    const matchesText = s.title.toLowerCase().includes(query) || s.code.toLowerCase().includes(query) || s.description.toLowerCase().includes(query);
    const matchesArea = area === 'all' || s.targetArea.includes(area);
    return matchesText && matchesArea;
  });
  renderServices(filtered);
}

// 4. MODAL FICHA TÉCNICA COMPLETA
function openServiceModal(code) {
  const srv = servicesData.find(s => s.code === code);
  if (!srv) return;
  
  document.getElementById('modal-service-code').textContent = srv.code;
  document.getElementById('modal-service-title').textContent = srv.title;
  document.getElementById('modal-service-subtitle').textContent = `${srv.line} • Área Beneficiaria: ${srv.targetArea}`;
  
  document.getElementById('modal-service-body').innerHTML = `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="p-4 rounded-2xl bg-green-50/70 border border-green-200">
                        <h4 class="font-extrabold text-green-900 text-xs uppercase mb-2 flex items-center gap-1.5">
                            <span>✓</span> Qué Incluye el Servicio
                        </h4>
                        <ul class="space-y-1.5 text-xs text-green-950 list-disc pl-4">
                            ${srv.includes.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="p-4 rounded-2xl bg-red-50/70 border border-red-200">
                        <h4 class="font-extrabold text-red-900 text-xs uppercase mb-2 flex items-center gap-1.5">
                            <span>✕</span> Qué NO Incluye (Exclusiones)
                        </h4>
                        <ul class="space-y-1.5 text-xs text-red-950 list-disc pl-4">
                            ${srv.excludes.map(e => `<li>${e}</li>`).join('')}
                        </ul>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                        <span class="text-[11px] font-extrabold uppercase text-slate-500 block">Requisitos / Entradas (Insumos)</span>
                        <ul class="mt-1.5 space-y-1 text-xs font-medium text-slate-800 list-disc pl-4">
                            ${srv.inputs.map(inp => `<li>${inp}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="p-4 rounded-2xl bg-orange-50/60 border border-orange-200">
                        <span class="text-[11px] font-extrabold uppercase text-orange-700 block">Producto Final (Salida Entregable)</span>
                        <p class="mt-1.5 text-xs font-semibold text-slate-800 leading-relaxed">${srv.outputs}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-slate-400 font-bold block">Canal Oficial:</span>
                        <span class="font-semibold text-slate-800 mt-0.5 block">${srv.channel}</span>
                    </div>
                    <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                        <span class="text-amber-700 font-bold block">Tiempo ANS:</span>
                        <span class="font-extrabold text-slate-900 mt-0.5 block">${srv.ansTime}</span>
                    </div>
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-slate-400 font-bold block">Centro de Costos:</span>
                        <span class="font-semibold text-slate-800 mt-0.5 block">${srv.budgetCenter}</span>
                    </div>
                </div>
            `;
  
  document.getElementById('modal-request-btn').onclick = () => {
    closeServiceModal();
    openTicketModal(srv.code);
  };
  
  const modal = document.getElementById('service-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeServiceModal() {
  const modal = document.getElementById('service-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// 5. RENDERIZAR TABLA ANS Y FILTROS
function renderAnsTable(priorityFilter = 'all') {
  const tbody = document.getElementById('ans-table-body');
  const items = priorityFilter === 'all' ? ansData : ansData.filter(a => a.priority === priorityFilter);
  
  tbody.innerHTML = items.map(row => {
    let badge = 'bg-green-100 text-green-800';
    if (row.priority === 'Alta') badge = 'bg-red-100 text-red-700';
    if (row.priority === 'Media') badge = 'bg-amber-100 text-amber-800';
    
    return `
                <tr class="hover:bg-orange-50/40 transition-colors">
                    <td class="py-3.5 px-6 font-bold text-slate-900">${row.category}</td>
                    <td class="py-3.5 px-6 text-slate-600">${row.req}</td>
                    <td class="py-3.5 px-6 font-medium text-slate-700">${row.area}</td>
                    <td class="py-3.5 px-6"><span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${badge}">${row.priority}</span></td>
                    <td class="py-3.5 px-6 font-bold text-orange-700">${row.time}</td>
                </tr>`;
  }).join('');
}

function filterAns(priority) {
  document.querySelectorAll('.ans-filter-btn').forEach(btn => {
    if (btn.dataset.ansBtn === priority) {
      btn.className = 'ans-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-orange-600 text-white shadow-sm';
    } else {
      btn.className = 'ans-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200';
    }
  });
  renderAnsTable(priority);
}

// 6. INTERACTIVIDAD ORGANIGRAMA
const orgRolesInfo = {
  gerente: {
    badge: 'Dirección General',
    title: 'Gerente General / Propietario (1 funcionario)',
    desc: 'Lidera la dirección estratégica del negocio, aprueba compras mayores, supervisa los Acuerdos de Niveles de Servicio (ANS) y administra el grupo WhatsApp Business «Soporte Administrativo La Cucha».',
    docs: 'Actas de comité, directivas internas, acuerdos comerciales e informes de gestión.'
  },
  operativa: {
    badge: 'Área Misional • Producción',
    title: 'Líder y Auxiliar de Operativa (Planchero Líder + Auxiliar • 2 funcionarios)',
    desc: 'Ejecutan la preparación de hamburguesas, salchipapas y burritos bajo normas BPM/INVIMA (Res. 2674), controlan rotación PEPS en cocina y solicitan requisiciones oportunas.',
    docs: 'Órdenes de producción, listas de chequeo BPM, fichas técnicas y control de despachos.'
  },
  comercial: {
    badge: 'Área Comercial • Ventas y Servicio',
    title: 'Líder y Auxiliar de Comercial (Caja, Meseros y Domicilios • 2 funcionarios)',
    desc: 'Gestionan pedidos en mesa, caja y WhatsApp corporativo, realizan cobros en efectivo/Nequi/Bancolombia y coordinan entregas domiciliarias en menos de 15 minutos.',
    docs: 'Arqueos diarios de caja, portafolio de productos, comandas y registro de PQRS.'
  },
  administrativo: {
    badge: 'Área de Apoyo • Soporte Administrativo',
    title: 'Líder y Auxiliar de Administrativo (Compras, Archivo y Frío • 2 funcionarios)',
    desc: 'Consolidan compras martes y viernes en Plaza Minorista, custodian facturas bajo Ley 594, registran temperaturas dos veces al día (4:00 p.m. y 10:00 p.m.) y gestionan mantenimientos.',
    docs: 'Órdenes de compra, comprobantes de egreso, control de temperatura y actas de inventario.'
  }
};

function selectOrgRole(roleKey) {
  const info = orgRolesInfo[roleKey];
  document.getElementById('org-detail-badge').textContent = info.badge;
  document.getElementById('org-detail-title').textContent = info.title;
  document.getElementById('org-detail-desc').textContent = info.desc;
  document.getElementById('org-detail-docs').textContent = info.docs;
  showToast(`Visualizando funciones: ${info.title}`);
}

// 7. SIMULADOR DE RADICACIÓN DE TICKETS
let ticketCounter = 1;
function openTicketModal(preselectCode = null) {
  if (preselectCode) {
    document.getElementById('t-service').value = preselectCode;
  }
  document.getElementById('ticket-result').classList.add('hidden');
  const modal = document.getElementById('ticket-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeTicketModal() {
  const modal = document.getElementById('ticket-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function submitTicket(e) {
  e.preventDefault();
  const name = document.getElementById('t-name').value;
  const area = document.getElementById('t-area').value;
  const service = document.getElementById('t-service').value;
  const priority = document.getElementById('t-priority').value;
  const desc = document.getElementById('t-desc').value;
  
  const ansMap = {
    'SER-ADM-01': 'Suministro inmediato en apertura / Compra Miércoles o Sábado',
    'SER-ADM-02': 'Máximo 30 minutos tras radicación',
    'SER-ADM-03': priority === 'Alta' ? 'Emergencia: Máximo 2 horas' : 'Mantenimiento preventivo mensual',
    'SER-ADM-04': 'Base caja 4:00 p.m. / Pago proveedores Lunes < 5:00 p.m.',
    'FOR-TH-05': 'Respuesta administrativa en máximo 24 horas (o inmediata en urgencia)',
    'FOR-TH-06': 'Programación y notificación con mínimo 15 días hábiles de antelación',
    'FOR-TH-07': 'Radicación y trámite ante EPS/nómina en máximo 48 horas hábiles',
    'FOR-TH-08': 'Aprobación y acta de traslado antes de iniciar el nuevo turno'
  };
  
  const code = `TCK-2026-${String(ticketCounter++).padStart(3, '0')}`;
  document.getElementById('res-ticket-code').textContent = code;
  document.getElementById('res-ticket-summary').innerHTML = `<strong>${name}</strong> (${area}) radicó solicitud en <strong>${service}</strong> con prioridad <strong>${priority}</strong>: <em>"${desc}"</em>.`;
  document.getElementById('res-ticket-ans').textContent = ansMap[service] || 'Sujeto a ANS del portafolio';
  document.getElementById('ticket-result').classList.remove('hidden');
  showToast(`Ticket ${code} radicado exitosamente`);
}

// 8. CALCULADORA KPI EN VIVO
function calculateKPIs() {
  // ANS
  const ok = parseFloat(document.getElementById('kpi-ans-ok').value) || 0;
  const total = parseFloat(document.getElementById('kpi-ans-total').value) || 1;
  const ansPct = ((ok / total) * 100).toFixed(1);
  const ansEl = document.getElementById('kpi-ans-result');
  ansEl.textContent = `${ansPct}% ${ansPct >= 95 ? '✓' : '⚠'}`;
  ansEl.className = `text-xl font-black ${ansPct >= 95 ? 'text-green-600' : 'text-red-600'}`;
  
  // Mermas
  const mVal = parseFloat(document.getElementById('kpi-merma-val').value) || 0;
  const mTot = parseFloat(document.getElementById('kpi-merma-total').value) || 1;
  const mermaPct = ((mVal / mTot) * 100).toFixed(1);
  const mermaEl = document.getElementById('kpi-merma-result');
  mermaEl.textContent = `${mermaPct}% ${mermaPct <= 2 ? '✓' : '⚠'}`;
  mermaEl.className = `text-xl font-black ${mermaPct <= 2 ? 'text-green-600' : 'text-red-600'}`;
  
  // CSAT
  const csat = parseFloat(document.getElementById('kpi-csat-range').value).toFixed(1);
  const csatEl = document.getElementById('kpi-csat-result');
  csatEl.textContent = `${csat} / 5.0 ${csat >= 4.2 ? '✓' : '⚠'}`;
  csatEl.className = `text-xl font-black ${csat >= 4.2 ? 'text-green-600' : 'text-amber-600'}`;
}

// 9. FORMATOS OFICIALES EDITABLES GTC 185 (8 ANEXOS)
const formsTemplates = {
  'FOR-ADM-01': {
    title: 'FORMATO DE REQUISICIÓN DE INSUMOS Y PAPELERÍA',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha de Solicitud:</label><input type="date" value="2026-12-02" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Área Solicitante:</label><input type="text" value="Cocina y Plancha" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Responsable Turno:</label><input type="text" value="Líder de Operativa" class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <table class="w-full text-xs border border-slate-300">
                        <thead class="bg-slate-100">
                            <tr>
                                <th class="border border-slate-300 p-2 text-left">Ítem / Insumo Requerido</th>
                                <th class="border border-slate-300 p-2 text-center w-24">Cant. Actual</th>
                                <th class="border border-slate-300 p-2 text-center w-24">Cant. Pedida</th>
                                <th class="border border-slate-300 p-2 text-left">Observación PEPS</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Carne molida artesanal (Lb)" class="w-full bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="8 Lb" class="w-full text-center bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="35 Lb" class="w-full text-center font-bold bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Compra Plaza Minorista - Viernes" class="w-full bg-transparent"></td>
                            </tr>
                            <tr>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Talonarios comanda numerados + Rollos térmicos" class="w-full bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="1 und" class="w-full text-center bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="6 und" class="w-full text-center font-bold bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Entrega ANS máx 30 min en caja" class="w-full bg-transparent"></td>
                            </tr>
                            <tr>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Cajas hamburguesa y bolsas kraft domicilio" class="w-full bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="40 und" class="w-full text-center bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5 text-center"><input type="text" value="200 und" class="w-full text-center font-bold bg-transparent"></td>
                                <td class="border border-slate-300 p-1.5"><input type="text" value="Alistar antes de 4:00 p.m." class="w-full bg-transparent"></td>
                            </tr>
                        </tbody>
                    </table>`
  },
  'FOR-OPE-02': {
    title: 'LISTA DE CHEQUEO DE RECEPCIÓN DE PEDIDOS Y CADENA DE FRÍO',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Proveedor:</label><input type="text" value="Distribuidora Cárnica Minorista" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Hora de Recepción:</label><input type="text" value="03:45 p. m." class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">N° Factura / Remisión:</label><input type="text" value="REM-8492" class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <table class="w-full text-xs border border-slate-300">
                        <thead class="bg-slate-100">
                            <tr>
                                <th class="border border-slate-300 p-2 text-left">Producto / Insumo</th>
                                <th class="border border-slate-300 p-2 text-center">Temp. Medida</th>
                                <th class="border border-slate-300 p-2 text-center">Rango INVIMA</th>
                                <th class="border border-slate-300 p-2 text-center">Estado Empaque</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="border border-slate-300 p-2 font-semibold">Proteínas Frescas (Carne / Pechuga)</td>
                                <td class="border border-slate-300 p-2 text-center"><input type="text" value="2.8 °C" class="w-20 text-center font-bold text-green-700 bg-green-50 rounded"></td>
                                <td class="border border-slate-300 p-2 text-center text-slate-500">0 °C a 4 °C</td>
                                <td class="border border-slate-300 p-2 text-center font-bold text-green-700">✓ Sellado / Aprobado</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-300 p-2 font-semibold">Papas Francesas Congeladas</td>
                                <td class="border border-slate-300 p-2 text-center"><input type="text" value="-18.5 °C" class="w-20 text-center font-bold text-green-700 bg-green-50 rounded"></td>
                                <td class="border border-slate-300 p-2 text-center text-slate-500">-18 °C</td>
                                <td class="border border-slate-300 p-2 text-center font-bold text-green-700">✓ Sellado / Rotulado PEPS</td>
                            </tr>
                        </tbody>
                    </table>`
  },
  'FOR-TES-03': {
    title: 'FORMATO DE ARQUEO DIARIO DE CAJA Y REMISIÓN DE VALES',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Cajero Responsable:</label><input type="text" value="Líder de Comercial" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Base Inicial (4:00 p.m.):</label><input type="text" value="$ 150.000" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-orange-700"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Turno Operativo:</label><input type="text" value="4:00 p.m. - 11:30 p.m." class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                            <div class="font-bold text-slate-800 border-b pb-1">Consolidado de Ingresos</div>
                            <div class="flex justify-between"><span>Ventas Efectivo:</span> <input type="text" value="$ 680.000" class="text-right font-bold w-28 bg-white border rounded px-1.5"></div>
                            <div class="flex justify-between"><span>Transferencias Nequi / QR Bancolombia:</span> <input type="text" value="$ 540.000" class="text-right font-bold w-28 bg-white border rounded px-1.5"></div>
                            <div class="flex justify-between"><span>Datáfono Débito / Crédito:</span> <input type="text" value="$ 210.000" class="text-right font-bold w-28 bg-white border rounded px-1.5"></div>
                        </div>
                        <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                            <div class="font-bold text-amber-900 border-b border-amber-200 pb-1">Deducciones y Vales Autorizados</div>
                            <div class="flex justify-between"><span>Base Inicial a Reintegrar:</span> <span class="font-bold">$ 150.000</span></div>
                            <div class="flex justify-between"><span>Vales Domicilios / Caja Menor:</span> <input type="text" value="$ 35.000" class="text-right font-bold w-28 bg-white border rounded px-1.5"></div>
                            <div class="flex justify-between text-green-800 font-extrabold pt-1"><span>Estado de Cuadre:</span> <span>✓ SIN DIFERENCIA</span></div>
                        </div>
                    </div>`
  },
  'FOR-MAN-04': {
    title: 'ORDEN DE SOLICITUD DE MANTENIMIENTO PREVENTIVO / CORRECTIVO',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Equipo / Instalación:</label><input type="text" value="Freidora Industrial Doble" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Tipo de Intervención:</label><select class="w-full p-2 rounded-lg border border-slate-300 bg-white"><option>Correctivo Emergencia (ANS < 2h)</option><option>Preventivo Mensual</option></select></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Hora Reporte WhatsApp:</label><input type="text" value="06:15 p. m." class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <div class="text-xs space-y-2">
                        <label class="font-bold text-slate-700 block">Descripción Técnica de la Falla o Revisión:</label>
                        <textarea rows="2" class="w-full p-2.5 rounded-xl border border-slate-300">Fluctuación en termostato de cuba izquierda. Se notifica al técnico aliado autorizado cumpliendo tiempo máximo de atención de 2 horas.</textarea>
                    </div>`
  },
  'FOR-TH-05': {
    title: 'FORMATO DE SOLICITUD DE PERMISO LABORAL',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Nombre del Funcionario:</label><input type="text" value="Mateo Restrepo Ríos" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Cargo y Área Actual:</label><input type="text" value="Auxiliar de Operativa • Cocina" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Tipo de Permiso:</label><select class="w-full p-2 rounded-lg border border-slate-300 bg-white"><option>Cita Médica / EPS</option><option>Calamidad Doméstica</option><option>Diligencia Personal</option><option>Estudio / Trámite Oficial</option></select></div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha del Permiso:</label><input type="date" value="2026-12-04" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Franja Horaria Solicitada:</label><input type="text" value="04:00 p. m. - 06:30 p. m. (2.5 h)" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-orange-700"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Cobertura de Turno:</label><input type="text" value="Releva Auxiliar de Turno / Pre-turno" class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <div class="text-xs space-y-2">
                        <label class="font-bold text-slate-700 block">Motivo, Soporte Anexo y Acuerdo de Reposición / Compensación:</label>
                        <textarea rows="2" class="w-full p-2.5 rounded-xl border border-slate-300">Control médico programado en EPS Medellín. Se adjunta certificado de asistencia y se coordina cubrimiento operativo sin afectar el ANS de despacho.</textarea>
                    </div>`
  },
  'FOR-TH-06': {
    title: 'FORMATO DE SOLICITUD Y PROGRAMACIÓN DE VACACIONES',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Nombre del Funcionario:</label><input type="text" value="Camila Andrea López" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Cargo y Área:</label><input type="text" value="Cajera Principal • Comercial" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Período Causado:</label><input type="text" value="2025 - 2026 (15 días hábiles)" class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Inicio:</label><input type="date" value="2026-12-14" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Final:</label><input type="date" value="2026-12-28" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Reintegro a Labores:</label><input type="date" value="2026-12-29" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-green-700"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Días Disfrutados:</label><input type="text" value="15 días" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-center"></div>
                    </div>
                    <div class="text-xs space-y-2">
                        <label class="font-bold text-slate-700 block">Empalme Operativo, Custodia de Caja y Observaciones:</label>
                        <textarea rows="2" class="w-full p-2.5 rounded-xl border border-slate-300">Empalme de arqueo diario (FOR-TES-03), claves de datáfono y control de comandas asignado a Auxiliar de Comercial con supervisión de Gerencia.</textarea>
                    </div>`
  },
  'FOR-TH-07': {
    title: 'FORMATO DE REPORTE Y TRÁMITE DE LICENCIA DE MATERNIDAD',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Nombre de la Funcionaria:</label><input type="text" value="Valentina Ortiz Henao" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Cargo y Área:</label><input type="text" value="Auxiliar Administrativa • Soporte" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">EPS / Certificado Médico:</label><input type="text" value="Sura EPS • Cert. #LM-90481" class="w-full p-2 rounded-lg border border-slate-300"></div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Parto / Inicio:</label><input type="date" value="2026-12-05" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Vencimiento (18 sem):</label><input type="date" value="2027-04-11" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-amber-800"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Probable Reintegro:</label><input type="date" value="2027-04-12" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-green-700"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Duración Legal:</label><input type="text" value="126 días (18 sem)" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-center"></div>
                    </div>
                    <div class="text-xs space-y-2">
                        <label class="font-bold text-slate-700 block">Soporte Documental, Reemplazo Temporal y Lactancia:</label>
                        <textarea rows="2" class="w-full p-2.5 rounded-xl border border-slate-300">Se adjunta certificado de licencia emitido por médico tratante y registro civil/nacido vivo según corresponda. Reemplazo asignado en soporte administrativo y programación posterior de hora de lactancia.</textarea>
                    </div>`
  },
  'FOR-TH-08': {
    title: 'FORMATO DE TRASLADO DE ÁREA O PUESTO DE TRABAJO',
    html: `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Nombre del Funcionario:</label><input type="text" value="Sebastián Mejía Toro" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Área / Puesto Origen:</label><input type="text" value="Domicilios • Auxiliar Comercial" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Área / Puesto Destino:</label><input type="text" value="Cocina y Plancha • Auxiliar Operativa" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-orange-700"></div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div><label class="font-bold text-slate-600 block mb-1">Fecha Efectiva del Traslado:</label><input type="date" value="2026-12-07" class="w-full p-2 rounded-lg border border-slate-300"></div>
                        <div><label class="font-bold text-slate-600 block mb-1">Modalidad del Traslado:</label><select class="w-full p-2 rounded-lg border border-slate-300 bg-white"><option>Temporal (Cobertura / Apoyo)</option><option>Definitivo (Reubicación Interna)</option><option>Por Ergonomía / Salud Ocupacional</option></select></div>
                        <div><label class="font-bold text-slate-600 block mb-1">EPP / Dotación y Carné:</label><input type="text" value="Verificado BPM / Delantal y Cofia" class="w-full p-2 rounded-lg border border-slate-300 font-bold text-green-700"></div>
                    </div>
                    <div class="text-xs space-y-2">
                        <label class="font-bold text-slate-700 block">Justificación Administrativa, Entrega de Inventario/Caja y Acta de Compromiso:</label>
                        <textarea rows="2" class="w-full p-2.5 rounded-xl border border-slate-300">Optimización de capacidad operativa en hora pico y rotación interna del personal. Se realiza entrega formal de implementos del puesto anterior y capacitación en protocolos PEPS/BPM del nuevo puesto.</textarea>
                    </div>`
  }
};

function selectForm(code) {
  const tpl = formsTemplates[code];
  document.getElementById('doc-header-title').textContent = tpl.title;
  document.getElementById('doc-header-code').textContent = code;
  document.getElementById('doc-form-body').innerHTML = tpl.html;
  
  document.querySelectorAll('.form-selector-btn').forEach(btn => {
    if (btn.id === `tab-${code}`) {
      btn.className = 'form-selector-btn p-4 rounded-2xl border-2 border-orange-500 bg-orange-50 text-left transition-all shadow-sm';
    } else {
      btn.className = 'form-selector-btn p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-300 text-left transition-all';
    }
  });
}

function saveFormToast() {
  const code = document.getElementById('doc-header-code').textContent;
  showToast(`Formato ${code} validado y listo para archivo GTC 185`);
}

// 10. UTILIDADES DE NAVEGACIÓN, CLIPBOARD Y TOAST
function navigateTo(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === sectionId);
  });
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function copySpeech() {
  const speech = "Unidad de negocio La Cucha, área de [Cocina / Caja], le habla [Nombre], ¿en qué le puedo colaborar?";
  const tempInput = document.createElement('textarea');
  tempInput.value = speech;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  
  document.getElementById('copy-speech-label').textContent = '¡Speech Copiado!';
  showToast('Speech oficial copiado al portapapeles');
  setTimeout(() => {
    document.getElementById('copy-speech-label').textContent = 'Copiar Speech Oficial';
  }, 2500);
}

let toastTimeout;
function showToast(msg) {
  const box = document.getElementById('toast-box');
  document.getElementById('toast-message').textContent = msg;
  box.classList.remove('hidden');
  box.classList.add('flex');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    box.classList.add('hidden');
    box.classList.remove('flex');
  }, 3200);
}

// Inicialización al cargar la página
window.addEventListener('DOMContentLoaded', () => {
  renderServices(servicesData);
  renderAnsTable('all');
  selectForm('FOR-ADM-01');
  calculateKPIs();
});


const ketchupCursor = document.createElement('img');

ketchupCursor.id = 'ketchup-cursor';
ketchupCursor.src = 'img/salsa.svg';

document.body.appendChild(ketchupCursor);

// Seguimiento del mouse
document.addEventListener('mousemove', (e) => {
    ketchupCursor.style.left = `${e.clientX}px`;
    ketchupCursor.style.top = `${e.clientY}px`;
});

// Salpicadura al hacer clic
document.addEventListener('click', (e) => {
    const splash = document.createElement('img');

    splash.src = 'img/salsa-click.svg';
    splash.className = 'ketchup-splash';

    splash.style.left = `${e.clientX}px`;
    splash.style.top = `${e.clientY}px`;

    document.body.appendChild(splash);

    setTimeout(() => {
        splash.remove();
    }, 700);
});