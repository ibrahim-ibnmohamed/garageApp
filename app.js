const STORAGE_KEY = "garagepilot-v1";
const API_BASE = location.protocol.startsWith("http") ? "api/index.php" : null;

const statuses = [
  "véhicule reçu",
  "diagnostic en cours",
  "devis en attente",
  "devis accepté",
  "pièces en commande",
  "réparation en cours",
  "contrôle qualité",
  "véhicule prêt",
  "véhicule livré",
  "intervention annulée",
];

const statusProgress = {
  "véhicule reçu": 5,
  "diagnostic en cours": 15,
  "devis en attente": 25,
  "devis accepté": 35,
  "pièces en commande": 45,
  "réparation en cours": 65,
  "contrôle qualité": 85,
  "véhicule prêt": 95,
  "véhicule livré": 100,
  "intervention annulée": 0,
};

const quoteStatuses = ["en attente de validation", "accepté", "refusé"];
const paymentMethods = ["espèces", "carte bancaire", "virement", "chèque", "paiement en plusieurs fois"];

const modules = [
  { id: "dashboard", title: "Tableau de bord", roles: ["admin"] },
  { id: "search", title: "Recherche", roles: ["admin", "mechanic", "bodyworker", "stock", "client"] },
  { id: "clientDetail", title: "Dossier client", roles: ["admin", "mechanic", "bodyworker", "stock", "client"], hidden: true },
  { id: "clients", title: "Clients", roles: ["admin"] },
  { id: "vehicles", title: "Véhicules", roles: ["admin", "mechanic", "bodyworker"] },
  { id: "interventions", title: "Interventions", roles: ["admin", "mechanic", "bodyworker"] },
  { id: "stock", title: "Stock pièces", roles: ["admin", "stock", "mechanic", "bodyworker"] },
  { id: "quotes", title: "Devis", roles: ["admin", "client"] },
  { id: "invoices", title: "Factures & paiements", roles: ["admin", "client"] },
  { id: "employees", title: "Employés", roles: ["admin"] },
  { id: "attendance", title: "Présences", roles: ["admin", "mechanic", "bodyworker", "stock"] },
  { id: "suppliers", title: "Fournisseurs", roles: ["admin", "stock"] },
  { id: "appointments", title: "Rendez-vous", roles: ["admin", "mechanic", "bodyworker"] },
  { id: "stats", title: "Statistiques", roles: ["admin"] },
  { id: "clientPortal", title: "Espace client", roles: ["client", "admin"] },
  { id: "notifications", title: "Notifications", roles: ["admin", "client"] },
];

const seedData = {
  schemaVersion: 1,
  activeModule: "dashboard",
  role: "admin",
  currentClientId: 1,
  selectedClientId: 1,
  searchFilters: {
    query: "",
    type: "all",
    status: "all",
    clientId: "all",
    vehicleId: "all",
  },
  clients: [
    { id: 1, name: "Karim Benali", phone: "06 21 45 87 10", email: "karim.benali@email.fr", address: "18 rue des Lilas, Paris", notes: "Client régulier. Préfère les notifications SMS." },
    { id: 2, name: "Nadia Martin", phone: "06 44 09 12 32", email: "nadia.martin@email.fr", address: "42 avenue Carnot, Lyon", notes: "Facturation société pour les interventions flotte." },
  ],
  vehicles: [
    { id: 1, clientId: 1, brand: "Peugeot", model: "308", plate: "GH-245-KL", vin: "VF3LBYHZPJS102455", mileage: 128450, fuel: "Diesel", year: 2018, condition: "Rayure aile arrière droite, voyant moteur allumé.", intakePhotos: ["Avant gauche", "Tableau de bord", "Aile arrière"] },
    { id: 2, clientId: 2, brand: "Renault", model: "Clio V", plate: "FM-992-QA", vin: "VF1RJA00367219044", mileage: 61200, fuel: "Essence", year: 2021, condition: "Choc pare-chocs avant, optique gauche fissurée.", intakePhotos: ["Pare-chocs", "Optique", "Capot"] },
  ],
  interventions: [
    { id: 1001, clientId: 1, vehicleId: 1, type: "mécanique", problem: "Perte de puissance et témoin moteur.", diagnostic: "Débitmètre encrassé, filtre à air saturé.", requiredParts: "Filtre à air, nettoyant admission", laborHours: 3, status: "réparation en cours", owner: "Sofiane Haddad", entryDate: "2026-05-16", dueDate: "2026-05-24", beforePhotos: ["Admission"], afterPhotos: ["Essai routier prévu"], notes: "Prévenir le client avant essai routier.", progress: 68, urgent: true },
    { id: 1002, clientId: 2, vehicleId: 2, type: "carrosserie", problem: "Pare-chocs avant endommagé.", diagnostic: "Remplacement pare-chocs et peinture complète.", requiredParts: "Pare-chocs avant, peinture gris métal", laborHours: 7, status: "devis en attente", owner: "Lina Costa", entryDate: "2026-05-17", dueDate: "2026-05-27", beforePhotos: ["Choc avant"], afterPhotos: [], notes: "Photos avant ajoutées au dossier.", progress: 25, urgent: false },
  ],
  stock: [
    { id: 1, vehicleId: 1, type: "vente interne", ref: "FLT-AIR-308", name: "Filtre à air Peugeot 308", brand: "Bosch", category: "Filtres", buyPrice: 12, sellPrice: 25, qty: 4, min: 5, supplier: "AutoParts Pro", location: "A-03" },
    { id: 2, vehicleId: 1, type: "vente interne", ref: "OIL-5W30", name: "Huile moteur 5W30 5L", brand: "TotalEnergies", category: "Huile moteur", buyPrice: 27, sellPrice: 45, qty: 18, min: 8, supplier: "LubriStock", location: "B-01" },
    { id: 3, vehicleId: null, type: "vente externe", ref: "BATT-70AH", name: "Batterie 70Ah", brand: "Varta", category: "Électricité", buyPrice: 78, sellPrice: 129, qty: 6, min: 3, supplier: "Battery Center", location: "M-12" },
  ],
  consumptions: [
    { id: 1, stockId: 1, vehicleId: 1, employee: "Sofiane Haddad", date: "2026-05-18", interventionId: 1001, qty: 1 },
  ],
  stockSales: [
    { id: 1, stockId: 3, vehicleId: 2, clientId: 2, date: "2026-05-19", qty: 1, unitPrice: 129, total: 129 },
  ],
  stockCart: [],
  quotes: [
    { id: 501, clientId: 1, vehicleId: 1, interventionId: 1001, parts: "Filtre à air, nettoyant admission", partsTotal: 57, laborTotal: 180, vat: 47.4, discount: 0, validUntil: "2026-06-02", status: "accepté" },
    { id: 502, clientId: 2, vehicleId: 2, interventionId: 1002, parts: "Pare-chocs avant, peinture gris métal", partsTotal: 310, laborTotal: 420, vat: 140, discount: 30, validUntil: "2026-06-05", status: "en attente de validation" },
  ],
  invoices: [
    { id: 801, quoteId: 501, clientId: 1, vehicleId: 1, total: 284.4, paid: 120, status: "partiellement payée", issuedAt: "2026-05-18" },
  ],
  payments: [
    { id: 1, invoiceId: 801, date: "2026-05-18", method: "carte bancaire", amount: 120 },
  ],
  employees: [
    { id: 1, name: "Sofiane Haddad", position: "Mécanicien", phone: "06 10 11 12 13", email: "sofiane@garage.local", appRole: "mechanic", startDate: "2024-03-12", contract: "CDI", rate: "22 €/h", active: true },
    { id: 2, name: "Lina Costa", position: "Carrossière", phone: "06 20 21 22 23", email: "lina@garage.local", appRole: "bodyworker", startDate: "2023-09-04", contract: "CDI", rate: "24 €/h", active: true },
    { id: 3, name: "Mehdi Roux", position: "Magasinier", phone: "06 30 31 32 33", email: "mehdi@garage.local", appRole: "stock", startDate: "2025-01-08", contract: "CDD", rate: "19 €/h", active: true },
  ],
  attendance: [
    { id: 1, employeeId: 1, date: "2026-05-20", in: "08:02", break: "00:45", out: "", status: "présent", overtime: "00:00" },
    { id: 2, employeeId: 2, date: "2026-05-20", in: "08:21", break: "00:35", out: "", status: "retard", overtime: "00:00" },
    { id: 3, employeeId: 3, date: "2026-05-20", in: "", break: "", out: "", status: "absence", overtime: "00:00" },
  ],
  suppliers: [
    { id: 1, name: "AutoParts Pro", phone: "01 44 10 20 30", email: "contact@autoparts.example", leadTime: "48h", lastOrder: "Filtres et plaquettes" },
    { id: 2, name: "LubriStock", phone: "01 45 30 20 10", email: "vente@lubristock.example", leadTime: "24h", lastOrder: "Huiles moteur" },
  ],
  appointments: [
    { id: 1, clientId: 1, vehicleId: 1, date: "2026-05-24", time: "10:00", type: "contrôle final", owner: "Sofiane Haddad", status: "planifié" },
    { id: 2, clientId: 2, vehicleId: 2, date: "2026-05-27", time: "15:00", type: "livraison véhicule", owner: "Lina Costa", status: "à confirmer" },
  ],
  messages: [
    { id: 1, clientId: 1, date: "2026-05-18", text: "Merci de me prévenir avant l’essai routier." },
  ],
  notifications: [
    { id: 1, target: "admin", channel: "application", text: "Stock faible : Filtre à air Peugeot 308", read: false },
    { id: 2, target: "client", clientId: 2, channel: "email", text: "Devis 502 disponible dans votre espace client.", read: false },
    { id: 3, target: "admin", channel: "application", text: "Intervention 1001 urgente, livraison prévue le 24/05/2026.", read: false },
  ],
};

let state = structuredClone(seedData);

const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(Number(value || 0));
const dateFr = (value) => (value ? new Date(value).toLocaleDateString("fr-FR") : "-");
const nextId = (items) => Math.max(0, ...items.map((item) => Number(item.id) || 0)) + 1;
const byId = (collection, id) => state[collection].find((item) => Number(item.id) === Number(id));
const clientName = (id) => byId("clients", id)?.name || "Client inconnu";
const vehicleName = (id) => {
  const vehicle = byId("vehicles", id);
  return vehicle ? `${vehicle.brand} ${vehicle.model} (${vehicle.plate})` : "Véhicule inconnu";
};
const optionalClientName = (id) => (Number(id) ? clientName(id) : "Client comptoir");
const optionalVehicleName = (id) => (Number(id) ? vehicleName(id) : "Sans véhicule");
const employeeName = (id) => byId("employees", id)?.name || "Employé inconnu";
const quoteTotal = (quote) => Number(quote.partsTotal) + Number(quote.laborTotal) + Number(quote.vat) - Number(quote.discount);
const progressForStatus = (status) => statusProgress[status] ?? 0;

function invoiceFromQuote(quote) {
  if (!quote || state.invoices.some((invoice) => Number(invoice.quoteId) === Number(quote.id))) return;

  state.invoices.push({
    id: nextId(state.invoices),
    quoteId: quote.id,
    clientId: quote.clientId,
    vehicleId: quote.vehicleId,
    total: quoteTotal(quote),
    paid: 0,
    status: "impayée",
    issuedAt: new Date().toISOString().slice(0, 10),
  });
}

function setQuoteStatus(quote, status) {
  quote.status = status;
  if (status === "accepté") {
    invoiceFromQuote(quote);
  }
}

function badge(text) {
  const value = String(text).toLowerCase();
  const tone = value.includes("accept") || value.includes("prêt") || value.includes("payée") || value.includes("présent")
    ? "green"
    : value.includes("attente") || value.includes("commande") || value.includes("retard") || value.includes("partiellement")
      ? "amber"
      : value.includes("refus") || value.includes("annul") || value.includes("absence") || value.includes("faible") || value.includes("impay")
        ? "red"
        : "blue";
  return `<span class="badge ${tone}">${text}</span>`;
}

async function loadState() {
  if (API_BASE) {
    try {
      const response = await fetch(`${API_BASE}?resource=all`);
      if (response.ok) return await response.json();
    } catch (error) {
      console.warn("API indisponible, stockage navigateur utilisé.", error);
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(seedData);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  if (API_BASE) {
    fetch(`${API_BASE}?resource=all`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    }).catch((error) => console.warn("Sauvegarde API impossible.", error));
  }
}

function allowedModules() {
  return modules.filter((module) => module.roles.includes(state.role));
}

function setModule(id) {
  state.activeModule = id;
  saveState();
  render();
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>
  `;
}

function statGrid(stats) {
  return `<div class="stats-grid">${stats.map((stat) => `<article class="stat-card"><span>${stat.label}</span><strong>${stat.value}</strong></article>`).join("")}</div>`;
}

function formSelect(name, options, selected = "") {
  return `<select name="${name}">${options.map((option) => `<option value="${option.value}" ${String(option.value) === String(selected) ? "selected" : ""}>${option.label}</option>`).join("")}</select>`;
}

function renderDashboard() {
  const today = "2026-05-20";
  const activeVehicles = state.interventions.filter((item) => !["véhicule livré", "intervention annulée"].includes(item.status)).length;
  const delivered = state.interventions.filter((item) => item.status === "véhicule livré").length;
  const revenueDay = state.payments.filter((payment) => payment.date === today).reduce((sum, payment) => sum + Number(payment.amount), 0);
  const revenueMonth = state.payments.reduce((sum, payment) => sum + Number(payment.amount), 0);
  const pendingQuotes = state.quotes.filter((quote) => quote.status === "en attente de validation").length;
  const unpaid = state.invoices.filter((invoice) => invoice.status !== "payée").length;
  const lowStock = state.stock.filter((part) => part.qty <= part.min).length;
  const present = state.attendance.filter((entry) => ["présent", "retard"].includes(entry.status)).length;
  const urgent = state.interventions.filter((item) => item.urgent).length;

  return `
    ${statGrid([
      { label: "Véhicules en cours", value: activeVehicles },
      { label: "Véhicules terminés", value: delivered },
      { label: "CA du jour", value: money(revenueDay) },
      { label: "CA du mois", value: money(revenueMonth) },
      { label: "Stock faible", value: lowStock },
    ])}
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Priorités atelier</h2><p class="muted">Devis en attente, factures impayées, urgences et tâches en retard.</p></div>${badge(`${urgent} urgences`)}</div>
        ${interventionTable(state.interventions)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Indicateurs admin</h2><p class="muted">Contrôle quotidien du garage.</p></div></div>
        <div class="kv">
          <span>Devis en attente</span><strong>${pendingQuotes}</strong>
          <span>Factures impayées</span><strong>${unpaid}</strong>
          <span>Employés présents</span><strong>${present}</strong>
          <span>Interventions urgentes</span><strong>${urgent}</strong>
          <span>Tâches en retard</span><strong>${state.appointments.filter((item) => item.status !== "terminé" && item.date < today).length}</strong>
        </div>
      </section>
    </div>
  `;
}

function searchText(...values) {
  return values
    .flat()
    .filter((value) => value !== null && value !== undefined)
    .join(" ")
    .toLowerCase();
}

function matchesSearch(record) {
  const filters = { ...seedData.searchFilters, ...(state.searchFilters || {}) };
  const query = filters.query.trim().toLowerCase();
  const textOk = !query || record.text.includes(query);
  const typeOk = filters.type === "all" || record.type === filters.type;
  const statusOk = filters.status === "all" || record.status === filters.status;
  const clientOk = filters.clientId === "all" || Number(record.clientId) === Number(filters.clientId);
  const vehicleOk = filters.vehicleId === "all" || Number(record.vehicleId) === Number(filters.vehicleId);
  return textOk && typeOk && statusOk && clientOk && vehicleOk;
}

function buildSearchRecords() {
  const clientLimited = state.role === "client";
  const currentClientId = state.currentClientId;
  const canSeeClients = state.role === "admin";
  const records = [];

  if (canSeeClients) {
    state.clients.forEach((client) => {
      records.push({
        type: "client",
        title: client.name,
        subtitle: `${client.phone} - ${client.email} - ${state.vehicles.filter((vehicle) => vehicle.clientId === client.id).map((vehicle) => `${vehicle.brand} ${vehicle.model} ${vehicle.plate}`).join(", ") || "aucun véhicule"}`,
        status: "actif",
        clientId: client.id,
        vehicleId: "",
        text: searchText(client.name, client.phone, client.email, client.address, client.notes, state.vehicles.filter((vehicle) => vehicle.clientId === client.id).map((vehicle) => [vehicle.brand, vehicle.model, vehicle.plate, vehicle.vin])),
      });
    });
  }

  state.vehicles
    .filter((vehicle) => !clientLimited || vehicle.clientId === currentClientId)
    .forEach((vehicle) => {
      records.push({
        type: "véhicule",
        title: `${vehicle.brand} ${vehicle.model} (${vehicle.plate})`,
        subtitle: `${clientName(vehicle.clientId)} - VIN ${vehicle.vin}`,
        status: "enregistré",
        clientId: vehicle.clientId,
        vehicleId: vehicle.id,
        text: searchText(vehicle.brand, vehicle.model, vehicle.plate, vehicle.vin, vehicle.fuel, vehicle.condition, clientName(vehicle.clientId)),
      });
    });

  return records;
}

function renderSearch() {
  const filters = { ...structuredClone(seedData.searchFilters), ...(state.searchFilters || {}) };
  const typeOptions = [
    { value: "all", label: "Clients et véhicules" },
    { value: "client", label: "Clients seulement" },
    { value: "véhicule", label: "Véhicules seulement" },
  ];
  if (!typeOptions.some((option) => option.value === filters.type)) filters.type = "all";
  const results = buildSearchRecords().filter(matchesSearch);

  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Recherche client ou voiture</h2><p class="muted">Cherche par nom de client, téléphone, marque, modèle, immatriculation ou VIN.</p></div>
        ${badge(`${results.length} résultat${results.length > 1 ? "s" : ""}`)}
      </div>
      <form id="searchForm" class="form-grid">
        <input class="full" name="query" value="${filters.query}" placeholder="Nom, téléphone, voiture, immatriculation ou VIN..." />
        ${formSelect("type", typeOptions, filters.type)}
        <div class="inline-actions full">
          <button class="primary-button" type="submit">Filtrer</button>
          <button class="ghost-button" type="button" id="clearSearch">Effacer</button>
        </div>
      </form>
    </section>
    <section class="panel">
      <div class="panel-header"><div><h2>Résultats</h2><p class="muted">Les résultats respectent les permissions du profil sélectionné.</p></div></div>
      <div class="card-grid">
        ${results.length ? results.map((record) => `
          <article class="record-card result-card" data-client-detail="${record.clientId}">
            <div class="inline-actions">
              ${badge(record.type)}
              ${badge(record.status)}
            </div>
            <h3>${record.title}</h3>
            <p class="muted">${record.subtitle}</p>
            <div class="kv">
              <span>Client</span><strong>${record.clientId ? clientName(record.clientId) : "-"}</strong>
              <span>Véhicule</span><strong>${record.vehicleId ? vehicleName(record.vehicleId) : "-"}</strong>
            </div>
            <button class="ghost-button" type="button">Voir le dossier client</button>
          </article>
        `).join("") : `<div class="record-card"><h3>Aucun résultat</h3><p class="muted">Modifie les filtres ou élargis la recherche.</p></div>`}
      </div>
    </section>
  `;
}

function renderClients() {
  const rows = state.clients.map((client) => `
    <tr>
      <td><strong>${client.name}</strong><br><span class="muted">${client.email}</span></td>
      <td>${client.phone}</td>
      <td>${client.address}</td>
      <td>${state.vehicles.filter((vehicle) => vehicle.clientId === client.id).length}</td>
      <td>${state.interventions.filter((item) => item.clientId === client.id).length}</td>
      <td>${money(state.invoices.filter((invoice) => invoice.clientId === client.id).reduce((sum, invoice) => sum + invoice.total, 0))}</td>
      <td>${client.notes}</td>
    </tr>
  `);

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Gestion des clients</h2><p class="muted">Coordonnées, véhicules, réparations, factures et observations.</p></div></div>
        ${table(["Client", "Téléphone", "Adresse", "Véhicules", "Réparations", "Factures", "Observations"], rows)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Nouvelle fiche client</h2><p class="muted">Création rapide d’un client.</p></div></div>
        <form id="clientForm" class="form-grid">
          <input name="name" placeholder="Nom et prénom" required />
          <input name="phone" placeholder="Téléphone" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="address" placeholder="Adresse" required />
          <textarea class="full" name="notes" placeholder="Observations particulières"></textarea>
          <button class="primary-button full" type="submit">Créer le client</button>
        </form>
      </section>
    </div>
  `;
}

function renderClientDetail() {
  const clientId = state.role === "client" ? state.currentClientId : state.selectedClientId;
  const client = byId("clients", clientId) || state.clients[0];
  const vehicles = state.vehicles.filter((vehicle) => vehicle.clientId === client.id);
  const interventions = state.interventions.filter((item) => item.clientId === client.id);
  const quotes = state.quotes.filter((quote) => quote.clientId === client.id);
  const invoices = state.invoices.filter((invoice) => invoice.clientId === client.id);
  const payments = state.payments.filter((payment) => invoices.some((invoice) => invoice.id === payment.invoiceId));
  const messages = state.messages.filter((message) => message.clientId === client.id);
  const history = [
    ...vehicles.map((vehicle) => ({ date: "Dossier", text: `Véhicule enregistré : ${vehicleName(vehicle.id)}` })),
    ...interventions.map((item) => ({ date: item.entryDate, text: `Intervention ${item.id} : ${item.type} - ${item.status}` })),
    ...quotes.map((quote) => ({ date: quote.validUntil, text: `Devis ${quote.id} : ${quote.status} - ${money(quoteTotal(quote))}` })),
    ...invoices.map((invoice) => ({ date: invoice.issuedAt, text: `Facture ${invoice.id} : ${invoice.status} - ${money(invoice.total)}` })),
    ...payments.map((payment) => ({ date: payment.date, text: `Paiement ${payment.method} : ${money(payment.amount)}` })),
    ...messages.map((message) => ({ date: message.date, text: `Message client : ${message.text}` })),
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2>Dossier client - ${client.name}</h2>
          <p class="muted">Toutes les informations client avec véhicules, réparations, devis, factures, paiements et historique.</p>
        </div>
        <button class="ghost-button" type="button" data-module="search">Retour recherche</button>
      </div>
      <div class="grid-3">
        <article class="record-card">
          <h3>Informations client</h3>
          <div class="kv">
            <span>Nom</span><strong>${client.name}</strong>
            <span>Téléphone</span><strong>${client.phone}</strong>
            <span>Email</span><strong>${client.email}</strong>
            <span>Adresse</span><strong>${client.address}</strong>
            <span>Observations</span><strong>${client.notes || "-"}</strong>
          </div>
        </article>
        <article class="record-card">
          <h3>Résumé</h3>
          <div class="kv">
            <span>Véhicules</span><strong>${vehicles.length}</strong>
            <span>Interventions</span><strong>${interventions.length}</strong>
            <span>Devis</span><strong>${quotes.length}</strong>
            <span>Factures</span><strong>${invoices.length}</strong>
            <span>Total facturé</span><strong>${money(invoices.reduce((sum, invoice) => sum + Number(invoice.total), 0))}</strong>
          </div>
        </article>
        <article class="record-card">
          <h3>Historique rapide</h3>
          <div class="timeline">
            ${history.slice(0, 4).map((item) => `<div class="timeline-item done"><span class="dot"></span><div><strong>${item.text}</strong><br><small class="muted">${item.date}</small></div></div>`).join("") || `<p class="muted">Aucun historique.</p>`}
          </div>
        </article>
      </div>
    </section>
    <section class="panel">
      <div class="panel-header"><div><h2>Véhicules du client</h2><p class="muted">Voitures liées à ce client.</p></div></div>
      ${table(["Véhicule", "Immatriculation", "VIN", "Kilométrage", "Carburant", "État"], vehicles.map((vehicle) => `
        <tr><td><strong>${vehicle.brand} ${vehicle.model}</strong></td><td>${vehicle.plate}</td><td>${vehicle.vin}</td><td>${vehicle.mileage.toLocaleString("fr-FR")} km</td><td>${vehicle.fuel}</td><td>${vehicle.condition}</td></tr>
      `))}
    </section>
    <section class="panel">
      <div class="panel-header"><div><h2>Réparations et interventions</h2><p class="muted">Historique atelier complet.</p></div></div>
      ${table(["N°", "Véhicule", "Type", "Diagnostic", "Statut", "Responsable", "Livraison"], interventions.map((item) => `
        <tr><td><strong>${item.id}</strong></td><td>${vehicleName(item.vehicleId)}</td><td>${item.type}</td><td>${item.diagnostic}</td><td>${badge(item.status)}</td><td>${item.owner}</td><td>${dateFr(item.dueDate)}</td></tr>
      `))}
    </section>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Devis</h2><p class="muted">Devis liés au client.</p></div></div>
        ${table(["Devis", "Véhicule", "Total", "Validité", "Statut"], quotes.map((quote) => `
          <tr><td><strong>${quote.id}</strong></td><td>${vehicleName(quote.vehicleId)}</td><td>${money(quoteTotal(quote))}</td><td>${dateFr(quote.validUntil)}</td><td>${badge(quote.status)}</td></tr>
        `))}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Factures et paiements</h2><p class="muted">Historique financier.</p></div></div>
        ${table(["Facture", "Total", "Payé", "Statut", "Date"], invoices.map((invoice) => `
          <tr><td><strong>${invoice.id}</strong></td><td>${money(invoice.total)}</td><td>${money(invoice.paid)}</td><td>${badge(invoice.status)}</td><td>${dateFr(invoice.issuedAt)}</td></tr>
        `))}
      </section>
    </div>
    <section class="panel">
      <div class="panel-header"><div><h2>Historique complet</h2><p class="muted">Chronologie client, véhicules, interventions, devis, factures, paiements et messages.</p></div></div>
      <div class="timeline">
        ${history.map((item) => `<div class="timeline-item done"><span class="dot"></span><div><strong>${item.text}</strong><br><small class="muted">${item.date}</small></div></div>`).join("") || `<p class="muted">Aucun historique.</p>`}
      </div>
    </section>
  `;
}

function renderVehicles() {
  const rows = state.vehicles.map((vehicle) => `
    <tr>
      <td><strong>${vehicle.brand} ${vehicle.model}</strong><br><span class="muted">${vehicle.plate}</span></td>
      <td>${clientName(vehicle.clientId)}</td>
      <td>${vehicle.vin}</td>
      <td>${vehicle.mileage.toLocaleString("fr-FR")} km</td>
      <td>${vehicle.fuel}</td>
      <td>${vehicle.year}</td>
      <td>${vehicle.condition}</td>
    </tr>
  `);

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Gestion des véhicules</h2><p class="muted">Identification, propriétaire, photos d’entrée et historique.</p></div></div>
        ${table(["Véhicule", "Propriétaire", "VIN", "Kilométrage", "Carburant", "Année", "État général"], rows)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Nouveau véhicule</h2><p class="muted">Enregistrement d’un véhicule à l’entrée.</p></div></div>
        <form id="vehicleForm" class="form-grid">
          <select name="clientId" required>
            <option value="" selected disabled>Choisi un client de la liste</option>
            ${state.clients.map((client) => `<option value="${client.id}">${client.name}</option>`).join("")}
          </select>
          <input name="brand" placeholder="Marque" required />
          <input name="model" placeholder="Modèle" required />
          <input name="plate" placeholder="Immatriculation" required />
          <input name="vin" placeholder="Numéro VIN" required />
          <input name="mileage" type="number" placeholder="Kilométrage" required />
          <input name="fuel" placeholder="Carburant" required />
          <input name="year" type="number" placeholder="Année" required />
          <textarea class="full" name="condition" placeholder="État général du véhicule"></textarea>
          <button class="primary-button full" type="submit">Enregistrer le véhicule</button>
        </form>
      </section>
    </div>
  `;
}

function interventionTable(items) {
  const rows = items.map((item) => `
    <tr>
      <td><strong>${item.id}</strong></td>
      <td>${clientName(item.clientId)}</td>
      <td>${vehicleName(item.vehicleId)}</td>
      <td>${item.type}</td>
      <td>${badge(item.status)}</td>
      <td>${item.owner}</td>
      <td>${dateFr(item.entryDate)}</td>
      <td>${dateFr(item.dueDate)}</td>
      <td><div class="progress" aria-label="${progressForStatus(item.status)}%"><span style="--value:${progressForStatus(item.status)}%"></span></div></td>
    </tr>
  `);
  return table(["N°", "Client", "Véhicule", "Type", "Statut", "Responsable", "Entrée", "Livraison", "Avancement"], rows);
}

function renderInterventions() {
  const visible = ["mechanic", "bodyworker"].includes(state.role)
    ? state.interventions.filter((item) => item.owner === roleEmployeeName() || (state.role === "bodyworker" && item.type === "carrosserie"))
    : state.interventions;

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Suivi des interventions</h2><p class="muted">Mécanique, diagnostic, carrosserie, entretien et réparation.</p></div></div>
        ${interventionTable(visible)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Créer ou mettre à jour</h2><p class="muted">Statut, remarques, pièces nécessaires et main-d’œuvre.</p></div></div>
        <form id="interventionForm" class="form-grid">
          <select id="interventionClientSelect" name="clientId" required>
            <option value="" selected disabled>Choisi un client de la liste</option>
            ${state.clients.map((client) => `<option value="${client.id}">${client.name}</option>`).join("")}
          </select>
          <select id="interventionVehicleSelect" name="vehicleId" required disabled>
            <option value="" selected>Choisi d’abord un client</option>
          </select>
          ${formSelect("type", ["mécanique", "diagnostic", "carrosserie", "entretien", "réparation"].map((type) => ({ value: type, label: type })))}
          ${formSelect("owner", state.employees.map((employee) => ({ value: employee.name, label: employee.name })))}
          <input name="entryDate" type="date" required />
          <input name="dueDate" type="date" required />
          <textarea class="full" name="problem" placeholder="Description du problème" required></textarea>
          <textarea class="full" name="diagnostic" placeholder="Diagnostic initial"></textarea>
          <textarea class="full" name="requiredParts" placeholder="Pièces nécessaires"></textarea>
          <input name="laborHours" type="number" min="0" step="0.5" placeholder="Main-d’œuvre prévue" />
          ${formSelect("status", statuses.map((status) => ({ value: status, label: status })))}
          <textarea class="full" name="notes" placeholder="Remarques internes"></textarea>
          <button class="primary-button full" type="submit">Créer l’intervention</button>
        </form>
        <form id="statusForm" class="form-grid">
          <h3 class="full">Mise à jour rapide</h3>
          <select id="statusClientSelect" name="clientId" required>
            <option value="" selected disabled>Choisi un client de la liste</option>
            ${state.clients.map((client) => `<option value="${client.id}">${client.name}</option>`).join("")}
          </select>
          <select id="statusVehicleSelect" name="vehicleId" required disabled>
            <option value="" selected>Choisi d’abord un client</option>
          </select>
          <select id="statusInterventionSelect" name="interventionId" required disabled>
            <option value="" selected>Choisi d’abord un véhicule</option>
          </select>
          ${formSelect("status", statuses.map((status) => ({ value: status, label: status })))}
          <textarea class="full" name="note" placeholder="Remarque ou problème signalé"></textarea>
          <button class="ghost-button full" type="submit">Enregistrer l’avancement</button>
        </form>
      </section>
    </div>
  `;
}

function renderStock() {
  const cart = state.stockCart || [];
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.total), 0);
  const stockRows = state.stock.map((part) => `
    <tr>
      <td><strong>${part.ref}</strong><br><span class="muted">${part.type}</span></td>
      <td>${part.name}<br><span class="muted">${part.brand}</span></td>
      <td>${part.vehicleId ? vehicleName(part.vehicleId) : "Universelle"}</td>
      <td>${money(part.buyPrice)}</td>
      <td>${money(part.sellPrice)}</td>
      <td>${part.qty <= part.min ? badge(`faible : ${part.qty}`) : part.qty}</td>
      <td>${part.supplier}</td>
      <td>${part.location}</td>
      <td>
        <form class="inline-actions stock-add-form" data-stock-id="${part.id}">
          <input name="qty" type="number" min="1" max="${part.qty}" value="1" ${part.qty <= 0 ? "disabled" : ""} />
          <button class="ghost-button" type="submit" ${part.qty <= 0 ? "disabled" : ""}>Ajouter</button>
        </form>
      </td>
    </tr>
  `);
  const cartRows = cart.map((item) => `
    <tr>
      <td><strong>${item.ref}</strong><br><span class="muted">${item.name}</span></td>
      <td>${item.qty}</td>
      <td>${money(item.unitPrice)}</td>
      <td>${money(item.total)}</td>
      <td><button class="danger-button" type="button" data-remove-cart="${item.stockId}">Retirer</button></td>
    </tr>
  `);
  const saleRows = (state.stockSales || []).map((sale) => {
    const part = byId("stock", sale.stockId);
    return `
      <tr>
        <td>${part ? `${part.ref} - ${part.name}` : "-"}</td>
        <td>${optionalClientName(sale.clientId)}</td>
        <td>${optionalVehicleName(sale.vehicleId)}</td>
        <td>${dateFr(sale.date)}</td>
        <td>${sale.qty}</td>
        <td>${money(sale.unitPrice)}</td>
        <td>${money(sale.total)}</td>
      </tr>
    `;
  });
  const consumptionRows = state.consumptions.map((item) => `
    <tr>
      <td>${byId("stock", item.stockId)?.name || "-"}</td>
      <td>${vehicleName(item.vehicleId)}</td>
      <td>${item.employee}</td>
      <td>${dateFr(item.date)}</td>
      <td>${item.interventionId}</td>
      <td>${item.qty}</td>
    </tr>
  `);

  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Caisse pièces</h2><p class="muted">Catalogue de vente avec référence, prix fournisseur, prix de vente et stock.</p></div></div>
      ${table(["Référence", "Pièce", "Compatibilité", "Prix fournisseur", "Prix de vente", "Qté", "Fournisseur", "Emplacement", "Panier"], stockRows)}
    </section>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Vente externe</h2><p class="muted">Vente comptoir normale, sans intervention obligatoire.</p></div>${badge(money(cartTotal))}</div>
        ${table(["Article", "Qté", "Prix vente", "Total", "Action"], cartRows.length ? cartRows : [`<tr><td colspan="5" class="muted">Panier vide.</td></tr>`])}
        <form id="checkoutForm" class="form-grid">
          <select name="clientId">
            <option value="">Client comptoir</option>
            ${state.clients.map((client) => `<option value="${client.id}">${client.name}</option>`).join("")}
          </select>
          <select name="vehicleId">
            <option value="">Sans véhicule</option>
            ${state.vehicles.map((vehicle) => `<option value="${vehicle.id}">${vehicleName(vehicle.id)}</option>`).join("")}
          </select>
          ${formSelect("method", paymentMethods.map((method) => ({ value: method, label: method })))}
          <button class="primary-button" type="submit" ${cart.length ? "" : "disabled"}>Valider la vente externe</button>
          <button class="ghost-button" id="clearCart" type="button" ${cart.length ? "" : "disabled"}>Vider le panier</button>
        </form>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Vente interne</h2><p class="muted">Sortie atelier obligatoirement liée à une intervention.</p></div></div>
        <form id="stockInternalForm" class="form-grid">
          ${formSelect("stockId", state.stock.map((part) => ({ value: part.id, label: `${part.ref} - ${part.name}` })))}
          ${formSelect("vehicleId", state.vehicles.map((vehicle) => ({ value: vehicle.id, label: vehicleName(vehicle.id) })))}
          ${formSelect("interventionId", state.interventions.map((item) => ({ value: item.id, label: `${item.id} - ${vehicleName(item.vehicleId)}` })))}
          ${formSelect("employee", state.employees.map((employee) => ({ value: employee.name, label: employee.name })))}
          <input name="qty" type="number" min="1" placeholder="Quantité interne" required />
          <button class="ghost-button full" type="submit">Valider la vente interne</button>
        </form>
      </section>
    </div>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Nouvelle pièce</h2><p class="muted">Créer une pièce avec référence, prix fournisseur, prix de vente et compatibilité optionnelle.</p></div></div>
        <form id="stockPartForm" class="form-grid">
          <input name="ref" placeholder="Référence pièce" required />
          <input name="name" placeholder="Nom de la pièce" required />
          <select name="vehicleId">
            <option value="">Pièce universelle / non liée</option>
            ${state.vehicles.map((vehicle) => `<option value="${vehicle.id}">${vehicleName(vehicle.id)}</option>`).join("")}
          </select>
          ${formSelect("type", [{ value: "vente externe", label: "Vente externe" }, { value: "vente interne", label: "Vente interne" }, { value: "vente externe et interne", label: "Vente externe et interne" }])}
          <input name="brand" placeholder="Marque" required />
          <input name="category" placeholder="Catégorie" required />
          <input name="buyPrice" type="number" step="0.01" placeholder="Prix fournisseur" required />
          <input name="sellPrice" type="number" step="0.01" placeholder="Prix de vente" required />
          <input name="qty" type="number" min="0" placeholder="Quantité" required />
          <input name="min" type="number" min="0" placeholder="Seuil alerte" required />
          <input name="supplier" placeholder="Fournisseur" required />
          <input name="location" placeholder="Emplacement" required />
          <button class="primary-button full" type="submit">Ajouter la pièce</button>
        </form>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Historique stock</h2><p class="muted">Ventes externes et ventes internes.</p></div></div>
        <h3>Ventes externes</h3>
        ${table(["Pièce", "Client", "Voiture", "Date", "Qté", "Prix vente", "Total"], saleRows)}
        <h3>Ventes internes liées à une intervention</h3>
        ${table(["Pièce", "Véhicule", "Employé", "Date", "Intervention", "Qté"], consumptionRows)}
      </section>
    </div>
  `;
}

function renderQuotes() {
  const quotes = state.role === "client" ? state.quotes.filter((quote) => quote.clientId === state.currentClientId) : state.quotes;
  const cards = quotes.map((quote) => `
    <article class="record-card">
      <h3>Devis ${quote.id}</h3>
      <div class="kv">
        <span>Client</span><strong>${clientName(quote.clientId)}</strong>
        <span>Véhicule</span><strong>${vehicleName(quote.vehicleId)}</strong>
        <span>Pièces</span><strong>${quote.parts}</strong>
        <span>Total</span><strong>${money(quoteTotal(quote))}</strong>
        <span>Validité</span><strong>${dateFr(quote.validUntil)}</strong>
        <span>Statut</span><strong>${badge(quote.status)}</strong>
        <span>Facture</span><strong>${state.invoices.some((invoice) => Number(invoice.quoteId) === Number(quote.id)) ? "créée" : "-"}</strong>
      </div>
      ${quote.status === "en attente de validation" ? `<div class="inline-actions"><button class="primary-button" data-quote="${quote.id}" data-action="accept" type="button">Accepter et créer facture</button><button class="danger-button" data-quote="${quote.id}" data-action="refuse" type="button">Refuser</button></div>` : ""}
    </article>
  `).join("");

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Gestion des devis</h2><p class="muted">Pièces, main-d’œuvre, TVA, remise, validité et statut.</p></div></div>
        <div class="card-grid">${cards}</div>
      </section>
      ${state.role === "admin" ? `
      <section class="panel">
        <div class="panel-header"><div><h2>Nouveau devis</h2><p class="muted">Création d’un devis lié à une intervention.</p></div></div>
        <form id="quoteForm" class="form-grid">
          ${formSelect("interventionId", state.interventions.map((item) => ({ value: item.id, label: `${item.id} - ${vehicleName(item.vehicleId)}` })))}
          <input name="parts" placeholder="Liste des pièces" required />
          <input name="partsTotal" type="number" step="0.01" placeholder="Coût pièces" required />
          <input name="laborTotal" type="number" step="0.01" placeholder="Main-d’œuvre" required />
          <input name="vat" type="number" step="0.01" placeholder="TVA" required />
          <input name="discount" type="number" step="0.01" placeholder="Remise" value="0" />
          <input name="validUntil" type="date" required />
          <p class="muted full">Statut initial : en attente de validation.</p>
          <button class="primary-button full" type="submit">Créer le devis</button>
        </form>
      </section>` : ""}
    </div>
  `;
}

function renderInvoices() {
  const invoices = state.role === "client" ? state.invoices.filter((invoice) => invoice.clientId === state.currentClientId) : state.invoices;
  const payments = state.role === "client"
    ? state.payments.filter((payment) => invoices.some((invoice) => invoice.id === payment.invoiceId))
    : state.payments;
  const totalBilled = invoices.reduce((sum, invoice) => sum + Number(invoice.total), 0);
  const totalPaid = invoices.reduce((sum, invoice) => sum + Number(invoice.paid), 0);
  const totalDue = totalBilled - totalPaid;
  const invoiceRows = invoices.map((invoice) => {
    const balance = Number(invoice.total) - Number(invoice.paid);
    return `
    <tr>
      <td><strong>${invoice.id}</strong><br><span class="muted">Devis ${invoice.quoteId}</span></td>
      <td>${clientName(invoice.clientId)}</td>
      <td>${vehicleName(invoice.vehicleId)}</td>
      <td>${dateFr(invoice.issuedAt)}</td>
      <td>${money(invoice.total)}</td>
      <td>${money(invoice.paid)}</td>
      <td>${money(balance)}</td>
      <td>${badge(invoice.status)}</td>
      <td><button class="ghost-button" type="button">PDF</button></td>
    </tr>
  `;
  });
  const paymentRows = payments.map((payment) => {
    const invoice = byId("invoices", payment.invoiceId);
    return `
      <tr>
        <td><strong>${payment.id}</strong></td>
        <td>Facture ${payment.invoiceId}</td>
        <td>${invoice ? clientName(invoice.clientId) : "-"}</td>
        <td>${dateFr(payment.date)}</td>
        <td>${payment.method}</td>
        <td>${money(payment.amount)}</td>
      </tr>
    `;
  });
  const payableInvoices = state.invoices.filter((invoice) => Number(invoice.paid) < Number(invoice.total));

  return `
    ${statGrid([
      { label: "Total facturé", value: money(totalBilled) },
      { label: "Total payé", value: money(totalPaid) },
      { label: "Reste à payer", value: money(totalDue) },
      { label: "Factures impayées", value: invoices.filter((invoice) => invoice.status !== "payée").length },
      { label: "Paiements", value: payments.length },
    ])}
    <section class="panel">
      <div class="panel-header"><div><h2>Factures</h2><p class="muted">Suivi du total, payé, reste à payer et statut.</p></div></div>
      ${table(["Facture", "Client", "Véhicule", "Date", "Total", "Payé", "Reste", "Statut", "PDF"], invoiceRows)}
    </section>
    <div class="grid-2">
      ${state.role === "admin" ? `
      <section class="panel">
        <div class="panel-header"><div><h2>Encaisser un paiement</h2><p class="muted">Paiement total ou partiel sur une facture non soldée.</p></div></div>
        <form id="paymentForm" class="form-grid">
          ${formSelect("invoiceId", payableInvoices.map((invoice) => ({ value: invoice.id, label: `Facture ${invoice.id} - ${clientName(invoice.clientId)} - reste ${money(Number(invoice.total) - Number(invoice.paid))}` })))}
          ${formSelect("method", paymentMethods.map((method) => ({ value: method, label: method })))}
          <input name="amount" type="number" step="0.01" placeholder="Montant" required />
          <input name="date" type="date" required />
          <button class="primary-button full" type="submit">Enregistrer le paiement</button>
        </form>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Facturation automatique</h2><p class="muted">Une facture est créée automatiquement quand un devis est accepté.</p></div></div>
        <div class="tag-list">
          <span class="tag">En attente de validation</span>
          <span class="tag">Accepté = facture créée</span>
          <span class="tag">Refusé = aucune facture</span>
        </div>
      </section>` : ""}
    </div>
    <section class="panel">
      <div class="panel-header"><div><h2>Historique des paiements</h2><p class="muted">Liste des encaissements enregistrés.</p></div></div>
      ${table(["N°", "Facture", "Client", "Date", "Moyen", "Montant"], paymentRows)}
    </section>
  `;
}

function renderEmployees() {
  const rows = state.employees.map((employee) => `
    <tr>
      <td><strong>${employee.name}</strong></td>
      <td>${employee.position}</td>
      <td>${employee.phone}</td>
      <td>${employee.email}</td>
      <td>${employee.appRole}</td>
      <td>${dateFr(employee.startDate)}</td>
      <td>${employee.contract}</td>
      <td>${employee.rate}</td>
      <td>${badge(employee.active ? "actif" : "inactif")}</td>
    </tr>
  `);

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Administration des employés</h2><p class="muted">Contrat, rôle logiciel, salaire ou taux horaire et statut.</p></div></div>
        ${table(["Nom", "Poste", "Téléphone", "Email", "Rôle", "Entrée", "Contrat", "Taux", "Statut"], rows)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Nouvel employé</h2><p class="muted">Création d’un compte administratif.</p></div></div>
        <form id="employeeForm" class="form-grid">
          <input name="name" placeholder="Nom et prénom" required />
          <input name="position" placeholder="Poste" required />
          <input name="phone" placeholder="Téléphone" required />
          <input name="email" type="email" placeholder="Email" required />
          ${formSelect("appRole", [{ value: "mechanic", label: "Employé / mécanicien" }, { value: "bodyworker", label: "Carrossier" }, { value: "stock", label: "Magasinier" }, { value: "admin", label: "Administrateur" }])}
          <input name="startDate" type="date" required />
          <input name="contract" placeholder="Contrat" required />
          <input name="rate" placeholder="Salaire ou taux horaire" required />
          <button class="primary-button full" type="submit">Créer l’employé</button>
        </form>
      </section>
    </div>
  `;
}

function renderAttendance() {
  const rows = state.attendance.map((entry) => `
    <tr>
      <td><strong>${employeeName(entry.employeeId)}</strong></td>
      <td>${dateFr(entry.date)}</td>
      <td>${entry.in || "-"}</td>
      <td>${entry.break || "-"}</td>
      <td>${entry.out || "-"}</td>
      <td>${entry.overtime || "00:00"}</td>
      <td>${badge(entry.status)}</td>
    </tr>
  `);

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Système de présence</h2><p class="muted">Arrivées, départs, pauses, absences, retards et heures supplémentaires.</p></div></div>
        ${table(["Employé", "Date", "Arrivée", "Pause", "Départ", "Heures sup.", "Statut"], rows)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Pointage</h2><p class="muted">Saisie rapide pour le suivi mensuel et l’export paie.</p></div></div>
        <form id="attendanceForm" class="form-grid">
          ${formSelect("employeeId", state.employees.map((employee) => ({ value: employee.id, label: employee.name })))}
          <input name="date" type="date" required />
          <input name="in" type="time" />
          <input name="break" type="text" placeholder="Pause 00:45" />
          <input name="out" type="time" />
          <input name="overtime" type="text" placeholder="Heures sup. 00:00" />
          ${formSelect("status", ["présent", "retard", "absence"].map((status) => ({ value: status, label: status })))}
          <button class="primary-button full" type="submit">Enregistrer la présence</button>
        </form>
      </section>
    </div>
  `;
}

function renderClientPortal() {
  const intervention = state.interventions.find((item) => item.clientId === state.currentClientId) || state.interventions[0];
  const quote = state.quotes.find((item) => item.interventionId === intervention.id);
  const invoice = state.invoices.find((item) => item.clientId === intervention.clientId);
  const currentIndex = statuses.indexOf(intervention.status);

  return `
    <section class="panel client-hero">
      <div>
        <p class="eyebrow">Suivi client en ligne</p>
        <h2>Votre véhicule est actuellement en ${intervention.status}.</h2>
        <p>Étape actuelle : ${intervention.status}. Date estimée de livraison : ${dateFr(intervention.dueDate)}.</p>
        <div class="progress"><span style="--value:${progressForStatus(intervention.status)}%"></span></div>
      </div>
      <div class="photo-grid">
        <div class="photo-box">Avant</div>
        <div class="photo-box">Travaux</div>
        <div class="photo-box">Après</div>
      </div>
    </section>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Étapes de réparation</h2><p class="muted">Étapes terminées et restantes.</p></div></div>
        <div class="timeline">
          ${statuses.map((step, index) => `<div class="timeline-item ${index <= currentIndex ? "done" : ""}"><span class="dot"></span><div><strong>${step}</strong><br><small class="muted">${index <= currentIndex ? "Terminé ou en cours" : "À venir"}</small></div></div>`).join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Dossier client</h2><p class="muted">Commentaires, devis, facture et message au garage.</p></div></div>
        <div class="kv">
          <span>Commentaire</span><strong>${intervention.notes}</strong>
          <span>Devis</span><strong>${quote ? `${quote.id} - ${quote.status}` : "-"}</strong>
          <span>Facture</span><strong>${invoice ? `${invoice.id} - ${invoice.status}` : "-"}</strong>
          <span>Livraison</span><strong>${dateFr(intervention.dueDate)}</strong>
        </div>
        <form id="messageForm" class="form-grid">
          <textarea class="full" name="text" placeholder="Envoyer un message au garage" required></textarea>
          <button class="primary-button full" type="submit">Envoyer le message</button>
        </form>
      </section>
    </div>
  `;
}

function renderSuppliers() {
  const rows = state.suppliers.map((supplier) => `<tr><td><strong>${supplier.name}</strong></td><td>${supplier.phone}</td><td>${supplier.email}</td><td>${supplier.leadTime}</td><td>${supplier.lastOrder}</td></tr>`);
  return `
    <div class="grid-2">
      <section class="panel"><div class="panel-header"><div><h2>Fournisseurs</h2><p class="muted">Commandes de pièces, délais, prix d’achat et historique.</p></div></div>${table(["Fournisseur", "Téléphone", "Email", "Délai", "Dernier achat"], rows)}</section>
      <section class="panel">
        <div class="panel-header"><div><h2>Nouveau fournisseur</h2><p class="muted">Référencement d’un fournisseur.</p></div></div>
        <form id="supplierForm" class="form-grid">
          <input name="name" placeholder="Fournisseur" required />
          <input name="phone" placeholder="Téléphone" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="leadTime" placeholder="Délai de livraison" required />
          <textarea class="full" name="lastOrder" placeholder="Historique des achats"></textarea>
          <button class="primary-button full" type="submit">Ajouter le fournisseur</button>
        </form>
      </section>
    </div>
  `;
}

function renderAppointments() {
  const rows = state.appointments.map((item) => `<tr><td>${dateFr(item.date)} ${item.time}</td><td>${clientName(item.clientId)}</td><td>${vehicleName(item.vehicleId)}</td><td>${item.type}</td><td>${item.owner}</td><td>${badge(item.status)}</td></tr>`);
  return `
    <div class="grid-2">
      <section class="panel"><div class="panel-header"><div><h2>Rendez-vous</h2><p class="muted">Diagnostic, réparation, contrôle final et livraison véhicule.</p></div></div>${table(["Date", "Client", "Véhicule", "Type", "Responsable", "Statut"], rows)}</section>
      <section class="panel">
        <div class="panel-header"><div><h2>Planifier</h2><p class="muted">Ajout d’un rendez-vous atelier.</p></div></div>
        <form id="appointmentForm" class="form-grid">
          ${formSelect("clientId", state.clients.map((client) => ({ value: client.id, label: client.name })))}
          ${formSelect("vehicleId", state.vehicles.map((vehicle) => ({ value: vehicle.id, label: vehicleName(vehicle.id) })))}
          <input name="date" type="date" required />
          <input name="time" type="time" required />
          ${formSelect("type", ["rendez-vous client", "diagnostic", "réparation", "contrôle final", "livraison véhicule"].map((type) => ({ value: type, label: type })))}
          ${formSelect("owner", state.employees.map((employee) => ({ value: employee.name, label: employee.name })))}
          <input name="status" placeholder="Statut" value="planifié" required />
          <button class="primary-button full" type="submit">Planifier</button>
        </form>
      </section>
    </div>
  `;
}

function renderStats() {
  const soldParts = state.consumptions.reduce((sum, item) => sum + Number(item.qty), 0);
  const avgProgress = Math.round(state.interventions.reduce((sum, item) => sum + progressForStatus(item.status), 0) / state.interventions.length);
  return `
    ${statGrid([
      { label: "Réparations fréquentes", value: "Mécanique" },
      { label: "Pièces utilisées", value: soldParts },
      { label: "CA mensuel", value: money(state.payments.reduce((sum, item) => sum + Number(item.amount), 0)) },
      { label: "Temps moyen", value: `${Math.round(state.interventions.reduce((sum, item) => sum + Number(item.laborHours), 0) / state.interventions.length)} h` },
      { label: "Avancement moyen", value: `${avgProgress}%` },
    ])}
    <section class="panel">
      <div class="panel-header"><div><h2>Performance employés</h2><p class="muted">Vue synthétique des affectations et interventions.</p></div></div>
      <div class="card-grid">
        ${state.employees.map((employee) => `<article class="record-card"><h3>${employee.name}</h3><div class="kv"><span>Poste</span><strong>${employee.position}</strong><span>Interventions</span><strong>${state.interventions.filter((item) => item.owner === employee.name).length}</strong><span>Présence</span><strong>${badge(state.attendance.find((entry) => entry.employeeId === employee.id)?.status || "non pointé")}</strong></div></article>`).join("")}
      </div>
    </section>
  `;
}

function renderNotifications() {
  const items = state.role === "client" ? state.notifications.filter((note) => note.target === "client" && note.clientId === state.currentClientId) : state.notifications.filter((note) => note.target === "admin");
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Notifications</h2><p class="muted">Email, SMS et notifications dans l’application.</p></div></div>
      <div class="timeline">
        ${items.map((note) => `<div class="timeline-item done"><span class="dot"></span><div><strong>${note.text}</strong><br><small class="muted">${note.channel}</small></div></div>`).join("")}
      </div>
    </section>
  `;
}

function roleEmployeeName() {
  return state.role === "mechanic" ? "Sofiane Haddad" : state.role === "bodyworker" ? "Lina Costa" : "Mehdi Roux";
}

function normalizeStateData() {
  state.stockSales = state.stockSales || [];
  state.quotes = state.quotes.map((quote) => {
    const status = ["accepté", "refusé"].includes(quote.status) ? quote.status : "en attente de validation";
    return { ...quote, status };
  });
  state.quotes.filter((quote) => quote.status === "accepté").forEach(invoiceFromQuote);
  state.stock = state.stock.map((part) => ({
    ...part,
    vehicleId: part.vehicleId || (String(part.ref).includes("308") ? 1 : String(part.ref).includes("70AH") ? 2 : state.vehicles[0]?.id),
    type: part.type === "consommation interne" || part.type === "utilisation interne" ? "vente interne" : part.type === "vente client" ? "vente externe" : part.type,
    buyPrice: Number(part.buyPrice || 0),
    sellPrice: Number(part.sellPrice || 0),
    qty: Number(part.qty || 0),
    min: Number(part.min || 0),
  }));
}

const renderers = {
  dashboard: renderDashboard,
  search: renderSearch,
  clientDetail: renderClientDetail,
  clients: renderClients,
  vehicles: renderVehicles,
  interventions: renderInterventions,
  stock: renderStock,
  quotes: renderQuotes,
  invoices: renderInvoices,
  employees: renderEmployees,
  attendance: renderAttendance,
  clientPortal: renderClientPortal,
  suppliers: renderSuppliers,
  appointments: renderAppointments,
  stats: renderStats,
  notifications: renderNotifications,
};

function renderNav() {
  $("#moduleNav").innerHTML = allowedModules().filter((module) => !module.hidden).map((module) => `
    <button class="nav-button ${module.id === state.activeModule ? "active" : ""}" type="button" data-module="${module.id}">
      <span>${module.title}</span><span aria-hidden="true">›</span>
    </button>
  `).join("");
}

function ensureAllowedModule() {
  if (!allowedModules().some((module) => module.id === state.activeModule)) {
    state.activeModule = allowedModules()[0].id;
  }
}

function populateInterventionVehicles(clientId) {
  const vehicleSelect = $("#interventionVehicleSelect");
  if (!vehicleSelect) return;

  const vehicles = state.vehicles.filter((vehicle) => Number(vehicle.clientId) === Number(clientId));
  vehicleSelect.disabled = !clientId || vehicles.length === 0;
  vehicleSelect.innerHTML = vehicles.length
    ? `<option value="" selected disabled>Choisi un véhicule lié à ce client</option>${vehicles.map((vehicle) => `<option value="${vehicle.id}">${vehicleName(vehicle.id)}</option>`).join("")}`
    : `<option value="" selected>Aucun véhicule lié à ce client</option>`;
}

function populateStatusVehicles(clientId) {
  const vehicleSelect = $("#statusVehicleSelect");
  const interventionSelect = $("#statusInterventionSelect");
  if (!vehicleSelect || !interventionSelect) return;

  const vehicles = state.vehicles.filter((vehicle) => Number(vehicle.clientId) === Number(clientId));
  vehicleSelect.disabled = !clientId || vehicles.length === 0;
  vehicleSelect.innerHTML = vehicles.length
    ? `<option value="" selected disabled>Choisi un véhicule lié à ce client</option>${vehicles.map((vehicle) => `<option value="${vehicle.id}">${vehicleName(vehicle.id)}</option>`).join("")}`
    : `<option value="" selected>Aucun véhicule lié à ce client</option>`;

  interventionSelect.disabled = true;
  interventionSelect.innerHTML = `<option value="" selected>Choisi d’abord un véhicule</option>`;
}

function populateStatusInterventions(vehicleId) {
  const clientSelect = $("#statusClientSelect");
  const interventionSelect = $("#statusInterventionSelect");
  if (!clientSelect || !interventionSelect) return;

  const interventions = state.interventions.filter((item) => Number(item.vehicleId) === Number(vehicleId) && Number(item.clientId) === Number(clientSelect.value));
  interventionSelect.disabled = !vehicleId || interventions.length === 0;
  interventionSelect.innerHTML = interventions.length
    ? `<option value="" selected disabled>Choisi une intervention de ce véhicule</option>${interventions.map((item) => `<option value="${item.id}">${item.id} - ${item.type} - ${item.status}</option>`).join("")}`
    : `<option value="" selected>Aucune intervention pour ce véhicule</option>`;
}

function bindForms() {
  document.querySelectorAll("#content [data-module]").forEach((button) => {
    button.addEventListener("click", () => setModule(button.dataset.module));
  });

  document.querySelectorAll("[data-client-detail]").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedClientId = Number(card.dataset.clientDetail);
      state.activeModule = "clientDetail";
      saveState();
      render();
    });
  });

  $("#searchForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.searchFilters = Object.fromEntries(new FormData(event.currentTarget));
    saveState();
    render();
  });

  $("#clearSearch")?.addEventListener("click", () => {
    state.searchFilters = structuredClone(seedData.searchFilters);
    saveState();
    render();
  });

  $("#clientForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.clients.push({ id: nextId(state.clients), ...Object.fromEntries(new FormData(event.currentTarget)) });
    saveState();
    render();
  });

  $("#vehicleForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.vehicles.push({ id: nextId(state.vehicles), ...data, clientId: Number(data.clientId), mileage: Number(data.mileage), year: Number(data.year), intakePhotos: ["Photo entrée"] });
    saveState();
    render();
  });

  $("#interventionClientSelect")?.addEventListener("change", (event) => {
    populateInterventionVehicles(event.currentTarget.value);
  });

  $("#statusClientSelect")?.addEventListener("change", (event) => {
    populateStatusVehicles(event.currentTarget.value);
  });

  $("#statusVehicleSelect")?.addEventListener("change", (event) => {
    populateStatusInterventions(event.currentTarget.value);
  });

  $("#interventionForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const vehicle = byId("vehicles", data.vehicleId);

    if (!vehicle || Number(vehicle.clientId) !== Number(data.clientId)) {
      alert("Choisi un véhicule déjà lié au client sélectionné.");
      return;
    }

    state.interventions.push({ id: nextId(state.interventions) + 1000, ...data, clientId: Number(data.clientId), vehicleId: Number(data.vehicleId), laborHours: Number(data.laborHours || 0), progress: progressForStatus(data.status), beforePhotos: ["Photo avant"], afterPhotos: [], urgent: false });
    state.notifications.unshift({ id: nextId(state.notifications), target: "admin", channel: "application", text: `Nouvelle intervention créée pour ${vehicleName(data.vehicleId)}.`, read: false });
    saveState();
    render();
  });

  $("#statusForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const intervention = byId("interventions", data.interventionId);

    if (!intervention || Number(intervention.clientId) !== Number(data.clientId) || Number(intervention.vehicleId) !== Number(data.vehicleId)) {
      alert("Choisi une intervention liée au client et au véhicule sélectionnés.");
      return;
    }

    intervention.status = data.status;
    intervention.progress = progressForStatus(data.status);
    if (data.note) intervention.notes = data.note;
    state.notifications.unshift({ id: nextId(state.notifications), target: "client", clientId: intervention.clientId, channel: "application", text: `Votre véhicule est maintenant : ${intervention.status}.`, read: false });
    saveState();
    render();
  });

  document.querySelectorAll(".stock-add-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const part = byId("stock", form.dataset.stockId);
      const qty = Number(new FormData(form).get("qty"));

      if (!part || qty < 1 || part.qty < qty) {
        alert("Stock insuffisant pour cet article.");
        return;
      }

      state.stockCart = state.stockCart || [];
      const existing = state.stockCart.find((item) => Number(item.stockId) === Number(part.id));
      const currentQty = existing ? Number(existing.qty) : 0;

      if (currentQty + qty > part.qty) {
        alert("Quantité supérieure au stock disponible.");
        return;
      }

      if (existing) {
        existing.qty += qty;
        existing.total = existing.qty * existing.unitPrice;
      } else {
        state.stockCart.push({
          stockId: part.id,
          ref: part.ref,
          name: part.name,
          qty,
          unitPrice: Number(part.sellPrice),
          total: qty * Number(part.sellPrice),
        });
      }

      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-remove-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      state.stockCart = (state.stockCart || []).filter((item) => Number(item.stockId) !== Number(button.dataset.removeCart));
      saveState();
      render();
    });
  });

  $("#clearCart")?.addEventListener("click", () => {
    state.stockCart = [];
    saveState();
    render();
  });

  $("#checkoutForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const cart = state.stockCart || [];

    if (!cart.length) {
      alert("Le panier est vide.");
      return;
    }

    const invalidItem = cart.find((item) => {
      const part = byId("stock", item.stockId);
      return !part || part.qty < item.qty;
    });

    if (invalidItem) {
      alert("Une pièce du panier n’a pas assez de stock disponible.");
      return;
    }

    const saleId = nextId(state.stockSales);
    cart.forEach((item, index) => {
      const part = byId("stock", item.stockId);
      part.qty -= Number(item.qty);
      state.stockSales.unshift({
        id: saleId + index,
        saleId,
        stockId: Number(item.stockId),
        vehicleId: data.vehicleId ? Number(data.vehicleId) : null,
        clientId: data.clientId ? Number(data.clientId) : null,
        date: new Date().toISOString().slice(0, 10),
        qty: Number(item.qty),
        unitPrice: Number(item.unitPrice),
        total: Number(item.total),
        method: data.method,
      });
      if (part.qty <= part.min) state.notifications.unshift({ id: nextId(state.notifications), target: "admin", channel: "application", text: `Stock faible : ${part.name}`, read: false });
    });

    state.stockCart = [];
    saveState();
    render();
  });

  $("#stockInternalForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const part = byId("stock", data.stockId);
    const intervention = byId("interventions", data.interventionId);
    const qty = Number(data.qty);

    if (!part || part.qty < qty) {
      alert("Stock insuffisant pour cette vente interne.");
      return;
    }

    if (Number(part.vehicleId) !== Number(data.vehicleId)) {
      alert("Cette pièce est liée à une autre voiture.");
      return;
    }

    if (!intervention || Number(intervention.vehicleId) !== Number(data.vehicleId)) {
      alert("Choisi une intervention liée à la voiture sélectionnée.");
      return;
    }

    part.qty -= qty;
    state.consumptions.unshift({ id: nextId(state.consumptions), stockId: Number(data.stockId), vehicleId: Number(data.vehicleId), employee: data.employee, date: new Date().toISOString().slice(0, 10), interventionId: Number(data.interventionId), qty });
    if (part.qty <= part.min) state.notifications.unshift({ id: nextId(state.notifications), target: "admin", channel: "application", text: `Stock faible : ${part.name}`, read: false });
    saveState();
    render();
  });

  $("#stockPartForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.stock.push({
      id: nextId(state.stock),
      vehicleId: data.vehicleId ? Number(data.vehicleId) : null,
      type: data.type,
      ref: data.ref,
      name: data.name,
      brand: data.brand,
      category: data.category,
      buyPrice: Number(data.buyPrice),
      sellPrice: Number(data.sellPrice),
      qty: Number(data.qty),
      min: Number(data.min),
      supplier: data.supplier,
      location: data.location,
    });
    saveState();
    render();
  });

  $("#quoteForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const intervention = byId("interventions", data.interventionId);
    state.quotes.push({ id: nextId(state.quotes), clientId: intervention.clientId, vehicleId: intervention.vehicleId, interventionId: Number(data.interventionId), parts: data.parts, partsTotal: Number(data.partsTotal), laborTotal: Number(data.laborTotal), vat: Number(data.vat), discount: Number(data.discount || 0), validUntil: data.validUntil, status: "en attente de validation" });
    saveState();
    render();
  });

  document.querySelectorAll("[data-quote]").forEach((button) => {
    button.addEventListener("click", () => {
      const quote = byId("quotes", button.dataset.quote);
      setQuoteStatus(quote, button.dataset.action === "accept" ? "accepté" : "refusé");
      state.notifications.unshift({ id: nextId(state.notifications), target: "admin", channel: "application", text: `Devis ${quote.id} ${quote.status} par le client.`, read: false });
      saveState();
      render();
    });
  });

  $("#paymentForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const invoice = byId("invoices", data.invoiceId);
    const amount = Number(data.amount);
    const balance = invoice ? Number(invoice.total) - Number(invoice.paid) : 0;

    if (!invoice || amount <= 0) {
      alert("Paiement invalide.");
      return;
    }

    if (amount > balance) {
      alert(`Le montant dépasse le reste à payer : ${money(balance)}.`);
      return;
    }

    invoice.paid += amount;
    invoice.status = invoice.paid >= invoice.total ? "payée" : "partiellement payée";
    state.payments.push({ id: nextId(state.payments), invoiceId: invoice.id, date: data.date, method: data.method, amount });
    saveState();
    render();
  });

  $("#employeeForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.employees.push({ id: nextId(state.employees), ...Object.fromEntries(new FormData(event.currentTarget)), active: true });
    saveState();
    render();
  });

  $("#attendanceForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.attendance.unshift({ id: nextId(state.attendance), ...data, employeeId: Number(data.employeeId) });
    saveState();
    render();
  });

  $("#messageForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.messages.unshift({ id: nextId(state.messages), clientId: state.currentClientId, date: new Date().toISOString().slice(0, 10), text: data.text });
    state.notifications.unshift({ id: nextId(state.notifications), target: "admin", channel: "application", text: `Message client : ${data.text}`, read: false });
    saveState();
    render();
  });

  $("#supplierForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.suppliers.push({ id: nextId(state.suppliers), ...Object.fromEntries(new FormData(event.currentTarget)) });
    saveState();
    render();
  });

  $("#appointmentForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.appointments.push({ id: nextId(state.appointments), ...data, clientId: Number(data.clientId), vehicleId: Number(data.vehicleId) });
    saveState();
    render();
  });
}

function render() {
  ensureAllowedModule();
  renderNav();
  $("#roleSelect").value = state.role;
  const module = modules.find((item) => item.id === state.activeModule);
  $("#pageTitle").textContent = module.title;
  $("#content").innerHTML = renderers[state.activeModule]();
  bindForms();
}

$("#moduleNav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-module]");
  if (button) setModule(button.dataset.module);
});

$("#roleSelect").addEventListener("change", (event) => {
  state.role = event.target.value;
  saveState();
  render();
});

$("#resetData").addEventListener("click", () => {
  state = structuredClone(seedData);
  saveState();
  render();
});

loadState().then((loaded) => {
  state = loaded?.schemaVersion === seedData.schemaVersion ? { ...structuredClone(seedData), ...loaded } : structuredClone(seedData);
  state.searchFilters = { ...structuredClone(seedData.searchFilters), ...(state.searchFilters || {}) };
  normalizeStateData();
  if (loaded?.schemaVersion !== seedData.schemaVersion) saveState();
  render();
});
