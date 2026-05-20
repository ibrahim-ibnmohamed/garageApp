<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-User-Role');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dataDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'data';
$dataFile = $dataDir . DIRECTORY_SEPARATOR . 'garage.json';

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0777, true);
}

if (!file_exists($dataFile)) {
    saveData(seedData(), $dataFile);
}

$method = $_SERVER['REQUEST_METHOD'];
$resource = $_GET['resource'] ?? 'all';
$id = isset($_GET['id']) ? (int) $_GET['id'] : null;
$role = $_SERVER['HTTP_X_USER_ROLE'] ?? 'admin';

try {
    $data = loadData($dataFile);
    authorize($role, $method, $resource);

    if ($resource === 'all') {
        if ($method === 'GET') {
            respond($data);
        }

        if ($method === 'PUT') {
            $incoming = requestJson();
            validateFullPayload($incoming);
            saveData($incoming, $dataFile);
            respond($incoming);
        }
    }

    if (!array_key_exists($resource, $data) || !is_array($data[$resource])) {
        fail('Ressource inconnue.', 404);
    }

    if ($method === 'GET') {
        if ($id === null) {
            respond($data[$resource]);
        }

        $item = findById($data[$resource], $id);
        $item ? respond($item) : fail('élément introuvable.', 404);
    }

    if ($method === 'POST') {
        $item = requestJson();
        $item['id'] = $item['id'] ?? nextId($data[$resource]);
        $data[$resource][] = $item;
        saveData($data, $dataFile);
        respond($item, 201);
    }

    if ($method === 'PATCH') {
        if ($id === null) {
            fail('Identifiant obligatoire.', 422);
        }

        $patch = requestJson();
        foreach ($data[$resource] as $index => $item) {
            if ((int) ($item['id'] ?? 0) === $id) {
                $data[$resource][$index] = array_replace($item, $patch);
                saveData($data, $dataFile);
                respond($data[$resource][$index]);
            }
        }

        fail('élément introuvable.', 404);
    }

    if ($method === 'DELETE') {
        if ($id === null) {
            fail('Identifiant obligatoire.', 422);
        }

        $before = count($data[$resource]);
        $data[$resource] = array_values(array_filter(
            $data[$resource],
            fn (array $item): bool => (int) ($item['id'] ?? 0) !== $id
        ));

        if (count($data[$resource]) === $before) {
            fail('élément introuvable.', 404);
        }

        saveData($data, $dataFile);
        respond(['deleted' => true]);
    }

    fail('Méthode non autorisée.', 405);
} catch (Throwable $exception) {
    fail($exception->getMessage(), 500);
}

function respond(mixed $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(string $message, int $status): void
{
    respond(['error' => $message], $status);
}

function requestJson(): array
{
    $raw = file_get_contents('php://input');
    $payload = json_decode($raw ?: '{}', true);

    if (!is_array($payload)) {
        fail('JSON invalide.', 422);
    }

    return $payload;
}

function loadData(string $dataFile): array
{
    $payload = json_decode((string) file_get_contents($dataFile), true);

    if (!is_array($payload)) {
        fail('Base de données JSON invalide.', 500);
    }

    return $payload;
}

function saveData(array $data, string $dataFile): void
{
    file_put_contents(
        $dataFile,
        json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE),
        LOCK_EX
    );
}

function findById(array $items, int $id): ?array
{
    foreach ($items as $item) {
        if ((int) ($item['id'] ?? 0) === $id) {
            return $item;
        }
    }

    return null;
}

function nextId(array $items): int
{
    $ids = array_map(fn (array $item): int => (int) ($item['id'] ?? 0), $items);
    return ($ids ? max($ids) : 0) + 1;
}

function validateFullPayload(array $payload): void
{
    foreach (['clients', 'vehicles', 'interventions', 'stock', 'quotes', 'employees', 'attendance', 'notifications'] as $key) {
        if (!array_key_exists($key, $payload)) {
            fail("Clé manquante : {$key}.", 422);
        }
    }
}

function authorize(string $role, string $method, string $resource): void
{
    if ($role === 'admin') {
        return;
    }

    $readOnly = $method === 'GET';
    $employeeResources = ['vehicles', 'interventions', 'stock', 'attendance'];
    $clientResources = ['quotes', 'interventions', 'vehicles'];

    if (in_array($role, ['employee', 'body', 'stock'], true)) {
        if ($readOnly && in_array($resource, array_merge($employeeResources, ['all']), true)) {
            return;
        }

        if (in_array($method, ['POST', 'PATCH', 'PUT'], true) && in_array($resource, ['interventions', 'attendance', 'all'], true)) {
            return;
        }
    }

    if ($role === 'client' && $readOnly && in_array($resource, array_merge($clientResources, ['all']), true)) {
        return;
    }

    fail('Accès refusé pour ce rôle.', 403);
}

function seedData(): array
{
    return [
        'activeModule' => 'dashboard',
        'role' => 'admin',
        'language' => 'fr',
        'clients' => [
            [
                'id' => 1,
                'name' => 'Karim Benali',
                'phone' => '06 21 45 87 10',
                'email' => 'karim.benali@email.fr',
                'address' => '18 rue des Lilas, Paris',
                'notes' => 'Client régulier, préfère les notifications SMS.',
            ],
            [
                'id' => 2,
                'name' => 'Nadia Martin',
                'phone' => '06 44 09 12 32',
                'email' => 'nadia.martin@email.fr',
                'address' => '42 avenue Carnot, Lyon',
                'notes' => 'Facturation société pour les interventions flotte.',
            ],
        ],
        'vehicles' => [
            [
                'id' => 1,
                'clientId' => 1,
                'brand' => 'Peugeot',
                'model' => '308',
                'plate' => 'GH-245-KL',
                'vin' => 'VF3LBYHZPJS102455',
                'mileage' => 128450,
                'fuel' => 'Diesel',
                'year' => 2018,
                'condition' => 'Rayure aile arrière droite, voyant moteur allumé.',
            ],
            [
                'id' => 2,
                'clientId' => 2,
                'brand' => 'Renault',
                'model' => 'Clio V',
                'plate' => 'FM-992-QA',
                'vin' => 'VF1RJA00367219044',
                'mileage' => 61200,
                'fuel' => 'Essence',
                'year' => 2021,
                'condition' => 'Choc pare-chocs avant, optique gauche fissurée.',
            ],
        ],
        'interventions' => [
            [
                'id' => 1001,
                'clientId' => 1,
                'vehicleId' => 1,
                'type' => 'mécanique',
                'problem' => 'Perte de puissance et témoin moteur.',
                'diagnostic' => 'Débitmètre encrassé, filtre à air saturé.',
                'status' => 'réparation en cours',
                'owner' => 'Sofiane Haddad',
                'entryDate' => '2026-05-16',
                'dueDate' => '2026-05-24',
                'parts' => ['Filtre à air', 'Nettoyant admission'],
                'laborHours' => 3,
                'notes' => 'Prévenir le client avant essai routier.',
                'progress' => 68,
            ],
            [
                'id' => 1002,
                'clientId' => 2,
                'vehicleId' => 2,
                'type' => 'carrosserie',
                'problem' => 'Pare-chocs avant endommagé.',
                'diagnostic' => 'Remplacement pare-chocs et peinture complète.',
                'status' => 'devis en attente',
                'owner' => 'Lina Costa',
                'entryDate' => '2026-05-17',
                'dueDate' => '2026-05-27',
                'parts' => ['Pare-chocs avant', 'Peinture gris métal'],
                'laborHours' => 7,
                'notes' => 'Photos avant ajoutées au dossier.',
                'progress' => 25,
            ],
        ],
        'stock' => [
            [
                'id' => 1,
                'ref' => 'FLT-AIR-308',
                'name' => 'Filtre à air Peugeot 308',
                'brand' => 'Bosch',
                'category' => 'Consommation interne',
                'buyPrice' => 12,
                'sellPrice' => 25,
                'qty' => 4,
                'min' => 5,
                'supplier' => 'AutoParts Pro',
                'location' => 'A-03',
            ],
            [
                'id' => 2,
                'ref' => 'OIL-5W30',
                'name' => 'Huile moteur 5W30 5L',
                'brand' => 'TotalEnergies',
                'category' => 'Consommation interne',
                'buyPrice' => 27,
                'sellPrice' => 45,
                'qty' => 18,
                'min' => 8,
                'supplier' => 'LubriStock',
                'location' => 'B-01',
            ],
            [
                'id' => 3,
                'ref' => 'BATT-70AH',
                'name' => 'Batterie 70Ah',
                'brand' => 'Varta',
                'category' => 'Vente client',
                'buyPrice' => 78,
                'sellPrice' => 129,
                'qty' => 6,
                'min' => 3,
                'supplier' => 'Battery Center',
                'location' => 'M-12',
            ],
        ],
        'quotes' => [
            [
                'id' => 501,
                'clientId' => 1,
                'vehicleId' => 1,
                'interventionId' => 1001,
                'status' => 'accepté',
                'validUntil' => '2026-06-02',
                'partsTotal' => 57,
                'laborTotal' => 180,
                'discount' => 0,
                'vat' => 47.4,
                'paid' => 120,
            ],
            [
                'id' => 502,
                'clientId' => 2,
                'vehicleId' => 2,
                'interventionId' => 1002,
                'status' => 'envoyé au client',
                'validUntil' => '2026-06-05',
                'partsTotal' => 310,
                'laborTotal' => 420,
                'discount' => 30,
                'vat' => 140,
                'paid' => 0,
            ],
        ],
        'employees' => [
            [
                'id' => 1,
                'name' => 'Sofiane Haddad',
                'role' => 'Mécanicien',
                'phone' => '06 10 11 12 13',
                'email' => 'sofiane@garage.local',
                'startDate' => '2024-03-12',
                'contract' => 'CDI',
                'rate' => '22 €/h',
                'active' => true,
            ],
            [
                'id' => 2,
                'name' => 'Lina Costa',
                'role' => 'Carrossière',
                'phone' => '06 20 21 22 23',
                'email' => 'lina@garage.local',
                'startDate' => '2023-09-04',
                'contract' => 'CDI',
                'rate' => '24 €/h',
                'active' => true,
            ],
            [
                'id' => 3,
                'name' => 'Mehdi Roux',
                'role' => 'Magasinier',
                'phone' => '06 30 31 32 33',
                'email' => 'mehdi@garage.local',
                'startDate' => '2025-01-08',
                'contract' => 'CDD',
                'rate' => '19 €/h',
                'active' => true,
            ],
        ],
        'attendance' => [
            ['id' => 1, 'employeeId' => 1, 'date' => '2026-05-18', 'in' => '08:02', 'break' => '00:45', 'out' => '', 'status' => 'présent'],
            ['id' => 2, 'employeeId' => 2, 'date' => '2026-05-18', 'in' => '08:21', 'break' => '00:35', 'out' => '', 'status' => 'retard'],
            ['id' => 3, 'employeeId' => 3, 'date' => '2026-05-18', 'in' => '', 'break' => '', 'out' => '', 'status' => 'absence'],
        ],
        'notifications' => [
            'Stock faible : Filtre à air Peugeot 308',
            'Devis 502 en attente de réponse client',
            'Intervention 1001 livraison prévue le 24/05/2026',
        ],
    ];
}
