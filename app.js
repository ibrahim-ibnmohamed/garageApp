const STORAGE_KEY = "garagepilot-mvp";
const API_BASE = window.location.protocol.startsWith("http") ? "api/index.php" : null;

const translations = {
  fr: {
    pageEyebrow: "Plateforme garage automobile",
    profile: "Profil",
    language: "Langue",
    reset: "Réinitialiser",
    dashboard: "Tableau de bord",
    clients: "Clients",
    vehicles: "Véhicules",
    interventions: "Interventions",
    stock: "Stock pièces",
    quotes: "Devis & factures",
    employees: "Employés",
    attendance: "Présences",
    client: "Espace client",
    requirements: "Cahier des charges",
    admin: "Administrateur",
    employee: "Employé",
    body: "Carrossier",
    stockRole: "Magasinier",
    clientRole: "Client",
  },
  en: {
    pageEyebrow: "Automotive garage platform",
    profile: "Profile",
    language: "Language",
    reset: "Reset",
    dashboard: "Dashboard",
    clients: "Customers",
    vehicles: "Vehicles",
    interventions: "Jobs",
    stock: "Parts stock",
    quotes: "Quotes & invoices",
    employees: "Employees",
    attendance: "Attendance",
    client: "Customer portal",
    requirements: "Requirements",
    admin: "Administrator",
    employee: "Employee",
    body: "Body technician",
    stockRole: "Stock manager",
    clientRole: "Customer",
  },
  ar: {
    pageEyebrow: "???? ????? ???? ????????",
    profile: "?????",
    language: "?????",
    reset: "????? ???????",
    dashboard: "???? ??????",
    clients: "???????",
    vehicles: "????????",
    interventions: "????????",
    stock: "????? ?????",
    quotes: "?????? ?????????",
    employees: "????????",
    attendance: "??????",
    client: "????? ??????",
    admin: "??????",
    employee: "????",
    body: "???? ?????",
    stockRole: "????? ???????",
    clientRole: "????",
  },
};

const textTranslations = {
  en: {
    "Interventions prioritaires": "Priority jobs",
    "Suivi atelier, devis, pièces et livraison.": "Workshop, quotes, parts and delivery tracking.",
    "Notifications": "Notifications",
    "Alertes client, stock et administration.": "Customer, stock and administration alerts.",
    "Fiches clients": "Customer files",
    "Coordonnées, véhicules, historique et observations.": "Contact details, vehicles, history and notes.",
    "Nouveau client": "New customer",
    "Ajout rapide dans le portefeuille client.": "Quick add to the customer portfolio.",
    "Nom et prénom": "Full name",
    "Téléphone": "Phone",
    "Email": "Email",
    "Adresse": "Address",
    "Observations particuliéres": "Special notes",
    "Ajouter le client": "Add customer",
    "Véhicules enregistrés": "Registered vehicles",
    "Identification, propriétaire, état d’entrée et historique.": "Identification, owner, intake condition and history.",
    "Client": "Customer",
    "Immat.": "Plate",
    "Kilométrage": "Mileage",
    "Carburant": "Fuel",
    "Année": "Year",
    "Suivi des interventions": "Job tracking",
    "Mécanique, diagnostic, carrosserie, entretien et réparation.": "Mechanical, diagnostic, bodywork, service and repair.",
    "Mettre à jour": "Update",
    "Avancement, remarques internes et consommation de pièces.": "Progress, internal notes and parts consumption.",
    "Progression %": "Progress %",
    "Remarque interne": "Internal note",
    "Enregistrer l’avancement": "Save progress",
    "Stock des pièces": "Parts stock",
    "Pièces à vendre et consommables atelier avec alertes de seuil.": "Retail parts and workshop consumables with threshold alerts.",
    "Devis et factures": "Quotes and invoices",
    "Acceptation client, TVA, remises, paiements partiels et reste à payer.": "Customer approval, VAT, discounts, partial payments and balance.",
    "Administration employés": "Employee administration",
    "Rôles, contrat, salaire et statut actif.": "Roles, contract, pay and active status.",
    "Présences du jour": "Today's attendance",
    "Arrivées, départs, pauses, retards et absences.": "Clock-ins, clock-outs, breaks, lateness and absences.",
    "Pointage rapide": "Quick clock-in",
    "Simulation de pointage employé pour le MVP.": "Employee clock-in simulation for the MVP.",
    "Pointer l’arrivée": "Clock in",
    "Suivi client en ligne": "Online customer tracking",
    "Étapes de réparation": "Repair steps",
    "Avancement visible par le client.": "Progress visible to the customer.",
    "Terminé ou en cours": "Done or current",
    "À venir": "Upcoming",
    "Dossier financier": "Financial file",
    "Devis, facture et paiement.": "Quote, invoice and payment.",
    "Envoyer un message": "Send message",
    "Télécharger PDF": "Download PDF",
    "Accepter": "Accept",
    "Refuser": "Refuse",
    "N°": "No.",
    "Véhicule": "Vehicle",
    "Type": "Type",
    "Statut": "Status",
    "Responsable": "Owner",
    "Livraison": "Delivery",
    "Progression": "Progress",
    "Référence": "Reference",
    "Pièce": "Part",
    "Catégorie": "Category",
    "Prix achat": "Buy price",
    "Prix vente": "Sale price",
    "Qté": "Qty",
    "Fournisseur": "Supplier",
    "Emplacement": "Location",
    "Nom": "Name",
    "Poste": "Position",
    "Entrée": "Start",
    "Contrat": "Contract",
    "Taux": "Rate",
    "Date": "Date",
    "Arrivée": "Clock-in",
    "Pause": "Break",
    "Départ": "Clock-out",
    "Payé": "Paid",
    "Reste": "Balance",
    "Total": "Total",
    "Validité": "Valid until",
    "Devis": "Quote",
  },
  ar: {
    "Interventions prioritaires": "???????? ??? ????????",
    "Suivi atelier, devis, pièces et livraison.": "?????? ?????? ??????? ?????? ????????.",
    "Notifications": "?????????",
    "Alertes client, stock et administration.": "??????? ??????? ???????? ????????.",
    "Fiches clients": "????? ???????",
    "Coordonnées, véhicules, historique et observations.": "?????? ??????? ????????? ?????? ??????????.",
    "Nouveau client": "???? ????",
    "Ajout rapide dans le portefeuille client.": "????? ????? ??? ????? ???????.",
    "Nom et prénom": "????? ??????",
    "Téléphone": "??????",
    "Email": "?????? ??????????",
    "Adresse": "???????",
    "Observations particuliéres": "??????? ????",
    "Ajouter le client": "????? ??????",
    "Véhicules enregistrés": "???????? ???????",
    "Identification, propriétaire, état d’entrée et historique.": "??????? ??????? ????? ?????? ??????.",
    "Client": "??????",
    "Immat.": "???????",
    "Kilométrage": "???????????",
    "Carburant": "??????",
    "Année": "?????",
    "Suivi des interventions": "?????? ????????",
    "Mécanique, diagnostic, carrosserie, entretien et réparation.": "????????? ???????? ???????? ???????? ????????.",
    "Mettre à jour": "?????",
    "Avancement, remarques internes et consommation de pièces.": "?????? ?????????? ???????? ???????? ?????.",
    "Progression %": "???? ?????? %",
    "Remarque interne": "?????? ??????",
    "Enregistrer l’avancement": "??? ??????",
    "Stock des pièces": "????? ?????",
    "Pièces à vendre et consommables atelier avec alertes de seuil.": "??? ????? ????????? ?????? ?? ??????? ???? ??????.",
    "Devis et factures": "?????? ?????????",
    "Acceptation client, TVA, remises, paiements partiels et reste à payer.": "?????? ?????? ???????? ????????? ???????? ???????.",
    "Administration employés": "????? ????????",
    "Rôles, contrat, salaire et statut actif.": "??????? ?????? ?????? ???????.",
    "Présences du jour": "???? ?????",
    "Arrivées, départs, pauses, retards et absences.": "?????? ??????? ??????????? ??????? ???????.",
    "Pointage rapide": "????? ???? ????",
    "Simulation de pointage employé pour le MVP.": "?????? ????? ???? ?????? ?????? ??????.",
    "Pointer l’arrivée": "????? ??????",
    "Suivi client en ligne": "?????? ?????? ??? ????????",
    "Étapes de réparation": "????? ???????",
    "Avancement visible par le client.": "?????? ?????? ??????.",
    "Terminé ou en cours": "???? ?? ????",
    "À venir": "????",
    "Dossier financier": "????? ??????",
    "Devis, facture et paiement.": "????? ????????? ??????.",
    "Envoyer un message": "????? ?????",
    "Télécharger PDF": "????? PDF",
    "Accepter": "????",
    "Refuser": "???",
    "N°": "???",
    "Véhicule": "???????",
    "Type": "?????",
    "Statut": "??????",
    "Responsable": "???????",
    "Livraison": "???????",
    "Progression": "??????",
    "Référence": "??????",
    "Pièce": "??????",
    "Catégorie": "?????",
    "Prix achat": "??? ??????",
    "Prix vente": "??? ?????",
    "Qté": "??????",
    "Fournisseur": "??????",
    "Emplacement": "??????",
    "Nom": "?????",
    "Poste": "??????",
    "Entrée": "??????",
    "Contrat": "?????",
    "Taux": "?????",
    "Date": "???????",
    "Arrivée": "??????",
    "Pause": "???????",
    "Départ": "??????",
    "Payé": "?????",
    "Reste": "??????",
    "Total": "???????",
    "Validité": "????????",
    "Devis": "???",
  },
};

function t(key) {
  const language = state?.language || "fr";
  return translations[language]?.[key] ?? translations.fr[key] ?? key;
}

function translateVisibleText(root = document) {
  const language = state?.language || "fr";
  if (language === "fr") return;

  const dictionary = textTranslations[language] || {};
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];

  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    const original = node.nodeValue.trim();
    if (dictionary[original]) {
      node.nodeValue = node.nodeValue.replace(original, dictionary[original]);
    }
  });

  root.querySelectorAll?.("[placeholder]").forEach((field) => {
    const translated = dictionary[field.getAttribute("placeholder")];
    if (translated) {
      field.setAttribute("placeholder", translated);
    }
  });
}

const statusSteps = [
  "véhicule reçu",
  "diagnostic en cours",
  "devis en attente",
  "devis accepté",
  "pièces en commande",
  "réparation en cours",
  "contrôle qualité",
  "véhicule prêt",
  "véhicule livré",
];

const modules = [
  { id: "dashboard", label: "Tableau de bord", roles: ["admin", "employee", "body", "stock"] },
  { id: "clients", label: "Clients", roles: ["admin"] },
  { id: "vehicles", label: "Véhicules", roles: ["admin", "employee", "body"] },
  { id: "interventions", label: "Interventions", roles: ["admin", "employee", "body"] },
  { id: "stock", label: "Stock pièces", roles: ["admin", "stock", "employee", "body"] },
  { id: "quotes", label: "Devis & factures", roles: ["admin", "client"] },
  { id: "employees", label: "Employés", roles: ["admin"] },
  { id: "attendance", label: "Présences", roles: ["admin", "employee", "body", "stock"] },
  { id: "client", label: "Espace client", roles: ["client", "admin"] },
  { id: "requirements", label: "Cahier des charges", roles: ["admin"] },
];

const seedData = {
  activeModule: "dashboard",
  role: "admin",
  language: "fr",
  clients: [
    {
      id: 1,
      name: "Karim Benali",
      phone: "06 21 45 87 10",
      email: "karim.benali@email.fr",
      address: "18 rue des Lilas, Paris",
      notes: "Client régulier, préfère les notifications SMS.",
    },
    {
      id: 2,
      name: "Nadia Martin",
      phone: "06 44 09 12 32",
      email: "nadia.martin@email.fr",
      address: "42 avenue Carnot, Lyon",
      notes: "Facturation société pour les interventions flotte.",
    },
  ],
  vehicles: [
    {
      id: 1,
      clientId: 1,
      brand: "Peugeot",
      model: "308",
      plate: "GH-245-KL",
      vin: "VF3LBYHZPJS102455",
      mileage: 128450,
      fuel: "Diesel",
      year: 2018,
      condition: "Rayure aile arrière droite, voyant moteur allumé.",
    },
    {
      id: 2,
      clientId: 2,
      brand: "Renault",
      model: "Clio V",
      plate: "FM-992-QA",
      vin: "VF1RJA00367219044",
      mileage: 61200,
      fuel: "Essence",
      year: 2021,
      condition: "Choc pare-chocs avant, optique gauche fissurée.",
    },
  ],
  interventions: [
    {
      id: 1001,
      clientId: 1,
      vehicleId: 1,
      type: "mécanique",
      problem: "Perte de puissance et témoin moteur.",
      diagnostic: "Débitmètre encrassé, filtre à air saturé.",
      status: "réparation en cours",
      owner: "Sofiane Haddad",
      entryDate: "2026-05-16",
      dueDate: "2026-05-24",
      parts: ["Filtre à air", "Nettoyant admission"],
      laborHours: 3,
      notes: "Prévenir le client avant essai routier.",
      progress: 68,
    },
    {
      id: 1002,
      clientId: 2,
      vehicleId: 2,
      type: "carrosserie",
      problem: "Pare-chocs avant endommagé.",
      diagnostic: "Remplacement pare-chocs et peinture complète.",
      status: "devis en attente",
      owner: "Lina Costa",
      entryDate: "2026-05-17",
      dueDate: "2026-05-27",
      parts: ["Pare-chocs avant", "Peinture gris métal"],
      laborHours: 7,
      notes: "Photos avant ajoutées au dossier.",
      progress: 25,
    },
  ],
  stock: [
    {
      id: 1,
      ref: "FLT-AIR-308",
      name: "Filtre à air Peugeot 308",
      brand: "Bosch",
      category: "Consommation interne",
      buyPrice: 12,
      sellPrice: 25,
      qty: 4,
      min: 5,
      supplier: "AutoParts Pro",
      location: "A-03",
    },
    {
      id: 2,
      ref: "OIL-5W30",
      name: "Huile moteur 5W30 5L",
      brand: "TotalEnergies",
      category: "Consommation interne",
      buyPrice: 27,
      sellPrice: 45,
      qty: 18,
      min: 8,
      supplier: "LubriStock",
      location: "B-01",
    },
    {
      id: 3,
      ref: "BATT-70AH",
      name: "Batterie 70Ah",
      brand: "Varta",
      category: "Vente client",
      buyPrice: 78,
      sellPrice: 129,
      qty: 6,
      min: 3,
      supplier: "Battery Center",
      location: "M-12",
    },
  ],
  quotes: [
    {
      id: 501,
      clientId: 1,
      vehicleId: 1,
      interventionId: 1001,
      status: "accepté",
      validUntil: "2026-06-02",
      partsTotal: 57,
      laborTotal: 180,
      discount: 0,
      vat: 47.4,
      paid: 120,
    },
    {
      id: 502,
      clientId: 2,
      vehicleId: 2,
      interventionId: 1002,
      status: "envoyé au client",
      validUntil: "2026-06-05",
      partsTotal: 310,
      laborTotal: 420,
      discount: 30,
      vat: 140,
      paid: 0,
    },
  ],
  employees: [
    {
      id: 1,
      name: "Sofiane Haddad",
      role: "Mécanicien",
      phone: "06 10 11 12 13",
      email: "sofiane@garage.local",
      startDate: "2024-03-12",
      contract: "CDI",
      rate: "22 €/h",
      active: true,
    },
    {
      id: 2,
      name: "Lina Costa",
      role: "Carrossière",
      phone: "06 20 21 22 23",
      email: "lina@garage.local",
      startDate: "2023-09-04",
      contract: "CDI",
      rate: "24 €/h",
      active: true,
    },
    {
      id: 3,
      name: "Mehdi Roux",
      role: "Magasinier",
      phone: "06 30 31 32 33",
      email: "mehdi@garage.local",
      startDate: "2025-01-08",
      contract: "CDD",
      rate: "19 €/h",
      active: true,
    },
  ],
  attendance: [
    { id: 1, employeeId: 1, date: "2026-05-18", in: "08:02", break: "00:45", out: "", status: "présent" },
    { id: 2, employeeId: 2, date: "2026-05-18", in: "08:21", break: "00:35", out: "", status: "retard" },
    { id: 3, employeeId: 3, date: "2026-05-18", in: "", break: "", out: "", status: "absence" },
  ],
  notifications: [
    "Stock faible : Filtre à air Peugeot 308",
    "Devis 502 en attente de réponse client",
    "Intervention 1001 livraison prévue le 24/05/2026",
  ],
};

let state = structuredClone(seedData);

async function loadState() {
  if (API_BASE) {
    try {
      const response = await fetch(API_BASE, {
        headers: { "X-User-Role": state.role },
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.warn("API indisponible, utilisation du stockage local.", error);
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
      headers: {
        "Content-Type": "application/json",
        "X-User-Role": "admin",
      },
      body: JSON.stringify(state),
    }).catch((error) => console.warn("Sauvegarde API impossible.", error));
  }
}

function byId(collection, id) {
  return state[collection].find((item) => item.id === Number(id));
}

function clientName(id) {
  return byId("clients", id)?.name ?? "Client inconnu";
}

function vehicleName(id) {
  const vehicle = byId("vehicles", id);
  return vehicle ? `${vehicle.brand} ${vehicle.model} (${vehicle.plate})` : "Véhicule inconnu";
}

function money(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}

function badge(text) {
  const tone = text.includes("accept") || text.includes("prêt") || text.includes("présent")
    ? "green"
    : text.includes("attente") || text.includes("commande") || text.includes("retard")
      ? "amber"
      : text.includes("faible") || text.includes("absence") || text.includes("impay")
        ? "red"
        : "blue";
  return `<span class="badge ${tone}">${text}</span>`;
}

function allowedModules() {
  return modules.filter((module) => module.roles.includes(state.role));
}

function setModule(moduleId) {
  state.activeModule = moduleId;
  saveState();
  render();
}

function renderNav() {
  const nav = document.querySelector("#moduleNav");
  nav.innerHTML = allowedModules()
    .map(
      (module) => `
        <button class="nav-button ${module.id === state.activeModule ? "active" : ""}" type="button" data-module="${module.id}">
          <span>${t(module.id)}</span>
          <span aria-hidden="true">>»</span>
        </button>
      `,
    )
    .join("");
}

function ensureAllowedModule() {
  if (!allowedModules().some((module) => module.id === state.activeModule)) {
    state.activeModule = allowedModules()[0].id;
  }
}

function renderStats(stats) {
  return `<div class="stats-grid">${stats
    .map(
      (stat) => `
        <article class="stat-card">
          <span>${stat.icon}</span>
          <strong>${stat.value}</strong>
          <small>${stat.label}</small>
        </article>
      `,
    )
    .join("")}</div>`;
}

function renderDashboard() {
  const current = state.interventions.filter((item) => !["véhicule livré", "intervention annulée"].includes(item.status));
  const finished = state.interventions.filter((item) => item.status === "véhicule livré");
  const revenueMonth = state.quotes.reduce((sum, quote) => sum + quote.paid, 0);
  const lowStock = state.stock.filter((part) => part.qty <= part.min);
  const present = state.attendance.filter((entry) => entry.status === "présent" || entry.status === "retard");

  return `
    ${renderStats([
      { icon: "V", value: current.length, label: "véhicules en cours" },
      { icon: "T", value: finished.length, label: "véhicules terminés" },
      { icon: "€", value: money(revenueMonth), label: "encaissé ce mois" },
      { icon: "S", value: lowStock.length, label: "alertes stock faible" },
    ])}
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Interventions prioritaires</h2>
            <p class="muted">Suivi atelier, devis, pièces et livraison.</p>
          </div>
          ${badge(`${present.length} présents`)}
        </div>
        ${interventionTable(state.interventions)}
      </section>
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Notifications</h2>
            <p class="muted">Alertes client, stock et administration.</p>
          </div>
        </div>
        <div class="timeline">
          ${state.notifications
            .map((note, index) => `<div class="timeline-item done"><span class="dot"></span><div><strong>${note}</strong><br><small>Alerte ${index + 1}</small></div></div>`)
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderClients() {
  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header">
          <div><h2>Fiches clients</h2><p class="muted">Coordonnées, véhicules, historique et observations.</p></div>
        </div>
        <div class="card-grid">
          ${state.clients
            .map(
              (client) => `
                <article class="record-card">
                  <h3>${client.name}</h3>
                  <div class="kv">
                    <span>Téléphone</span><strong>${client.phone}</strong>
                    <span>Email</span><strong>${client.email}</strong>
                    <span>Adresse</span><strong>${client.address}</strong>
                    <span>Véhicules</span><strong>${state.vehicles.filter((vehicle) => vehicle.clientId === client.id).length}</strong>
                  </div>
                  <p class="muted">${client.notes}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      ${clientForm()}
    </div>
  `;
}

function clientForm() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Nouveau client</h2><p class="muted">Ajout rapide dans le portefeuille client.</p></div></div>
      <form id="clientForm" class="form-grid">
        <input name="name" placeholder="Nom et prénom" required />
        <input name="phone" placeholder="Téléphone" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="address" placeholder="Adresse" required />
        <textarea class="full" name="notes" placeholder="Observations particuliéres"></textarea>
        <button class="primary-button full" type="submit">Ajouter le client</button>
      </form>
    </section>
  `;
}

function renderVehicles() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Véhicules enregistrés</h2><p class="muted">Identification, propriétaire, état d’entrée et historique.</p></div>
      </div>
      <div class="card-grid">
        ${state.vehicles
          .map(
            (vehicle) => `
              <article class="record-card">
                <h3>${vehicle.brand} ${vehicle.model}</h3>
                <div class="kv">
                  <span>Client</span><strong>${clientName(vehicle.clientId)}</strong>
                  <span>Immat.</span><strong>${vehicle.plate}</strong>
                  <span>VIN</span><strong>${vehicle.vin}</strong>
                  <span>Kilométrage</span><strong>${vehicle.mileage.toLocaleString("fr-FR")} km</strong>
                  <span>Carburant</span><strong>${vehicle.fuel}</strong>
                  <span>Année</span><strong>${vehicle.year}</strong>
                </div>
                <p class="muted">${vehicle.condition}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function interventionTable(items) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>N°</th><th>Client</th><th>Véhicule</th><th>Type</th><th>Statut</th><th>Responsable</th><th>Livraison</th><th>Progression</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (item) => `
                <tr>
                  <td><strong>${item.id}</strong></td>
                  <td>${clientName(item.clientId)}</td>
                  <td>${vehicleName(item.vehicleId)}</td>
                  <td>${item.type}</td>
                  <td>${badge(item.status)}</td>
                  <td>${item.owner}</td>
                  <td>${new Date(item.dueDate).toLocaleDateString("fr-FR")}</td>
                  <td><div class="progress" aria-label="${item.progress}%"><span style="--value:${item.progress}%"></span></div></td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderInterventions() {
  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header">
          <div><h2>Suivi des interventions</h2><p class="muted">Mécanique, diagnostic, carrosserie, entretien et réparation.</p></div>
        </div>
        ${interventionTable(state.interventions)}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Mettre à jour</h2><p class="muted">Avancement, remarques internes et consommation de pièces.</p></div></div>
        <form id="statusForm" class="form-grid">
          <select class="full" name="interventionId">
            ${state.interventions.map((item) => `<option value="${item.id}">${item.id} - ${vehicleName(item.vehicleId)}</option>`).join("")}
          </select>
          <select class="full" name="status">
            ${statusSteps.map((step) => `<option value="${step}">${step}</option>`).join("")}
          </select>
          <input name="progress" type="number" min="0" max="100" placeholder="Progression %" required />
          <textarea class="full" name="note" placeholder="Remarque interne"></textarea>
          <button class="primary-button full" type="submit">Enregistrer l’avancement</button>
        </form>
      </section>
    </div>
  `;
}

function renderStock() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Stock des pièces</h2><p class="muted">Pièces à vendre et consommables atelier avec alertes de seuil.</p></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Référence</th><th>Pièce</th><th>Catégorie</th><th>Prix achat</th><th>Prix vente</th><th>Qté</th><th>Fournisseur</th><th>Emplacement</th></tr></thead>
          <tbody>
            ${state.stock
              .map(
                (part) => `
                  <tr>
                    <td><strong>${part.ref}</strong></td>
                    <td>${part.name}<br><span class="muted">${part.brand}</span></td>
                    <td>${part.category}</td>
                    <td>${money(part.buyPrice)}</td>
                    <td>${money(part.sellPrice)}</td>
                    <td>${part.qty <= part.min ? badge(`faible : ${part.qty}`) : part.qty}</td>
                    <td>${part.supplier}</td>
                    <td>${part.location}</td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function quoteTotal(quote) {
  return quote.partsTotal + quote.laborTotal - quote.discount + quote.vat;
}

function renderQuotes() {
  const quotes = state.role === "client" ? state.quotes.filter((quote) => quote.clientId === 1) : state.quotes;
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Devis et factures</h2><p class="muted">Acceptation client, TVA, remises, paiements partiels et reste à payer.</p></div>
      </div>
      <div class="card-grid">
        ${quotes
          .map((quote) => {
            const total = quoteTotal(quote);
            const balance = total - quote.paid;
            return `
              <article class="record-card">
                <h3>Devis ${quote.id}</h3>
                <div class="kv">
                  <span>Client</span><strong>${clientName(quote.clientId)}</strong>
                  <span>Véhicule</span><strong>${vehicleName(quote.vehicleId)}</strong>
                  <span>Statut</span><strong>${badge(quote.status)}</strong>
                  <span>Validité</span><strong>${new Date(quote.validUntil).toLocaleDateString("fr-FR")}</strong>
                  <span>Total</span><strong>${money(total)}</strong>
                  <span>Payé</span><strong>${money(quote.paid)}</strong>
                  <span>Reste</span><strong>${balance > 0 ? money(balance) : "Soldé"}</strong>
                </div>
                ${
                  state.role === "client" && quote.status === "envoyé au client"
                    ? `<div class="inline-actions"><button class="primary-button" data-quote="${quote.id}" data-action="accept" type="button">Accepter</button><button class="danger-button" data-quote="${quote.id}" data-action="refuse" type="button">Refuser</button></div>`
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderEmployees() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Administration employés</h2><p class="muted">Rôles, contrat, salaire et statut actif.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nom</th><th>Poste</th><th>Téléphone</th><th>Email</th><th>Entrée</th><th>Contrat</th><th>Taux</th><th>Statut</th></tr></thead>
          <tbody>
            ${state.employees
              .map(
                (employee) => `
                  <tr>
                    <td><strong>${employee.name}</strong></td><td>${employee.role}</td><td>${employee.phone}</td><td>${employee.email}</td>
                    <td>${new Date(employee.startDate).toLocaleDateString("fr-FR")}</td><td>${employee.contract}</td><td>${employee.rate}</td><td>${badge(employee.active ? "actif" : "inactif")}</td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderAttendance() {
  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Présences du jour</h2><p class="muted">Arrivées, départs, pauses, retards et absences.</p></div></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Employé</th><th>Date</th><th>Arrivée</th><th>Pause</th><th>Départ</th><th>Statut</th></tr></thead>
            <tbody>
              ${state.attendance
                .map(
                  (entry) => `
                    <tr>
                      <td><strong>${byId("employees", entry.employeeId)?.name}</strong></td><td>${new Date(entry.date).toLocaleDateString("fr-FR")}</td>
                      <td>${entry.in || "-"}</td><td>${entry.break || "-"}</td><td>${entry.out || "-"}</td><td>${badge(entry.status)}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Pointage rapide</h2><p class="muted">Simulation de pointage employé pour le MVP.</p></div></div>
        <form id="attendanceForm" class="form-grid">
          <select class="full" name="employeeId">${state.employees.map((employee) => `<option value="${employee.id}">${employee.name}</option>`).join("")}</select>
          <select name="status"><option value="présent">Présent</option><option value="retard">Retard</option><option value="absence">Absence</option></select>
          <input name="in" type="time" value="08:00" />
          <button class="primary-button full" type="submit">Pointer l’arrivée</button>
        </form>
      </section>
    </div>
  `;
}

function renderClientPortal() {
  const intervention = state.interventions.find((item) => item.clientId === 1);
  const quote = state.quotes.find((item) => item.interventionId === intervention.id);
  const currentIndex = statusSteps.indexOf(intervention.status);
  return `
    <section class="panel client-hero">
      <div>
        <p class="eyebrow">Suivi client en ligne</p>
        <h2>Votre véhicule est actuellement en ${intervention.status}.</h2>
        <p>Étape actuelle : ${intervention.status}. Date estimée de livraison : ${new Date(intervention.dueDate).toLocaleDateString("fr-FR")}.</p>
        <div class="progress" aria-label="${intervention.progress}%"><span style="--value:${intervention.progress}%"></span></div>
      </div>
      <div class="photo-strip" aria-label="Photos avant et après">
        <div></div><div></div><div></div>
      </div>
    </section>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header"><div><h2>Étapes de réparation</h2><p class="muted">Avancement visible par le client.</p></div></div>
        <div class="timeline">
          ${statusSteps
            .map((step, index) => `<div class="timeline-item ${index <= currentIndex ? "done" : ""}"><span class="dot"></span><div><strong>${step}</strong><br><small>${index <= currentIndex ? "Terminé ou en cours" : "À venir"}</small></div></div>`)
            .join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Dossier financier</h2><p class="muted">Devis, facture et paiement.</p></div></div>
        <div class="kv">
          <span>Devis</span><strong>${quote.id}</strong>
          <span>Statut</span><strong>${badge(quote.status)}</strong>
          <span>Total</span><strong>${money(quoteTotal(quote))}</strong>
          <span>Payé</span><strong>${money(quote.paid)}</strong>
        </div>
        <div class="inline-actions">
          <button class="ghost-button" type="button">Envoyer un message</button>
          <button class="ghost-button" type="button">Télécharger PDF</button>
        </div>
      </section>
    </div>
  `;
}

function renderRequirements() {
  const mvpModules = [
    ["Connexion et rôles", "Admin, employé, carrossier, magasinier et client"],
    ["Clients et véhicules", "Fiches complètes, historique, état d’entrée et propriétaire"],
    ["Interventions", "Diagnostic, mécanique, carrosserie, statuts, responsable et livraison"],
    ["Stock", "Pièces à vendre, consommables internes, seuils et fournisseurs"],
    ["Devis et factures", "TVA, remise, paiements partiels, acceptation ou refus client"],
    ["Présences", "Pointage, retards, absences et historique exportable"],
    ["Espace client", "Avancement, étapes, photos, devis, facture et messages"],
  ];
  const v2Items = ["SMS et emails", "Signature électronique", "QR code de suivi", "Fournisseurs et commandes", "Rendez-vous", "Statistiques avancées", "Application mobile"];
  const permissions = [
    ["Voir tous les clients", "Oui", "Non", "Non", "Non", "Non"],
    ["Modifier le stock", "Oui", "Non", "Non", "Oui", "Non"],
    ["Créer une facture", "Oui", "Non", "Non", "Non", "Non"],
    ["Modifier l’avancement", "Oui", "Oui", "Oui", "Non", "Non"],
    ["Voir ses véhicules", "Non", "Non", "Non", "Non", "Oui"],
    ["Voir les statistiques", "Oui", "Non", "Non", "Non", "Non"],
  ];

  return `
    <div class="grid-2">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Périmètre professionnel</h2>
            <p class="muted">Garage mécanique, diagnostic, carrosserie, vente de pièces, stock, administration et suivi client.</p>
          </div>
          ${badge("MVP cadré")}
        </div>
        <div class="requirement-list">
          ${mvpModules
            .map(
              ([title, description]) => `
                <article class="requirement-item">
                  <strong>${title}</strong>
                  <span>${description}</span>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div><h2>Évolutions recommandées</h2><p class="muted">Fonctions à ajouter après validation de la version 1.</p></div>
        </div>
        <div class="tag-list">
          ${v2Items.map((item) => `<span class="tag">${item}</span>`).join("")}
        </div>
      </section>
    </div>
    <section class="panel">
      <div class="panel-header">
        <div><h2>Rôles et permissions</h2><p class="muted">Base de contrôle d’accès prévue pour les profils du garage.</p></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Fonctionnalité</th><th>Admin</th><th>Employé</th><th>Carrossier</th><th>Magasinier</th><th>Client</th></tr></thead>
          <tbody>
            ${permissions
              .map(
                (row) => `
                  <tr>
                    ${row.map((cell, index) => `<td>${index === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join("")}
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

const renderers = {
  dashboard: renderDashboard,
  clients: renderClients,
  vehicles: renderVehicles,
  interventions: renderInterventions,
  stock: renderStock,
  quotes: renderQuotes,
  employees: renderEmployees,
  attendance: renderAttendance,
  client: renderClientPortal,
  requirements: renderRequirements,
};

function bindForms() {
  document.querySelector("#clientForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.clients.push({ id: Date.now(), ...data });
    saveState();
    render();
  });

  document.querySelector("#statusForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const intervention = byId("interventions", data.interventionId);
    intervention.status = data.status;
    intervention.progress = Number(data.progress);
    if (data.note) {
      intervention.notes = data.note;
      state.notifications.unshift(`Intervention ${intervention.id} : ${data.note}`);
    }
    saveState();
    render();
  });

  document.querySelector("#attendanceForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const today = new Date().toISOString().slice(0, 10);
    state.attendance.unshift({
      id: Date.now(),
      employeeId: Number(data.employeeId),
      date: today,
      in: data.in,
      break: "00:00",
      out: "",
      status: data.status,
    });
    saveState();
    render();
  });

  document.querySelectorAll("[data-quote]").forEach((button) => {
    button.addEventListener("click", () => {
      const quote = byId("quotes", button.dataset.quote);
      quote.status = button.dataset.action === "accept" ? "accepté" : "refusé";
      state.notifications.unshift(`Devis ${quote.id} ${quote.status} par le client`);
      saveState();
      render();
    });
  });
}

function render() {
  ensureAllowedModule();
  renderNav();
  state.language = state.language || "fr";
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", state.language === "ar");
  document.querySelector("#roleSelect").value = state.role;
  document.querySelector("#languageSelect").value = state.language;
  document.querySelector('[data-i18n="pageEyebrow"]').textContent = t("pageEyebrow");
  document.querySelector('[data-i18n="profile"]').textContent = t("profile");
  document.querySelector('[data-i18n="language"]').textContent = t("language");
  document.querySelector('[data-i18n="reset"]').textContent = t("reset");
  document.querySelector('#roleSelect option[value="admin"]').textContent = t("admin");
  document.querySelector('#roleSelect option[value="employee"]').textContent = t("employee");
  document.querySelector('#roleSelect option[value="body"]').textContent = t("body");
  document.querySelector('#roleSelect option[value="stock"]').textContent = t("stockRole");
  document.querySelector('#roleSelect option[value="client"]').textContent = t("clientRole");
  const module = modules.find((item) => item.id === state.activeModule);
  document.querySelector("#pageTitle").textContent = t(module.id);
  document.querySelector("#content").innerHTML = renderers[state.activeModule]();
  translateVisibleText(document.querySelector("#content"));
  bindForms();
}

document.querySelector("#moduleNav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-module]");
  if (button) setModule(button.dataset.module);
});

document.querySelector("#roleSelect").addEventListener("change", (event) => {
  state.role = event.target.value;
  saveState();
  render();
});

document.querySelector("#languageSelect").addEventListener("change", (event) => {
  state.language = event.target.value;
  saveState();
  render();
});

document.querySelector("#resetData").addEventListener("click", () => {
  state = structuredClone(seedData);
  saveState();
  render();
});

async function init() {
  state = await loadState();
  render();
}

init();
