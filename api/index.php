<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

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
    file_put_contents($dataFile, json_encode(defaultData(), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

$resource = $_GET['resource'] ?? 'all';
$method = $_SERVER['REQUEST_METHOD'];

try {
    $data = json_decode((string) file_get_contents($dataFile), true);
    if (!is_array($data)) {
        throw new RuntimeException('Base JSON invalide.');
    }

    if ($method === 'GET') {
        if ($resource === 'all') {
            respond($data);
        }

        if (!array_key_exists($resource, $data)) {
            respond(['error' => 'Ressource inconnue.'], 404);
        }

        respond($data[$resource]);
    }

    if ($method === 'PUT' && $resource === 'all') {
        $incoming = json_decode((string) file_get_contents('php://input'), true);
        if (!is_array($incoming)) {
            respond(['error' => 'JSON invalide.'], 422);
        }

        file_put_contents($dataFile, json_encode($incoming, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        respond($incoming);
    }

    respond(['error' => 'Méthode non autorisée.'], 405);
} catch (Throwable $exception) {
    respond(['error' => $exception->getMessage()], 500);
}

function respond(mixed $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

function defaultData(): array
{
    return [
        'schemaVersion' => 1,
        'activeModule' => 'dashboard',
        'role' => 'admin',
        'currentClientId' => 1,
        'clients' => [],
        'vehicles' => [],
        'interventions' => [],
        'stock' => [],
        'consumptions' => [],
        'quotes' => [],
        'invoices' => [],
        'payments' => [],
        'employees' => [],
        'attendance' => [],
        'suppliers' => [],
        'appointments' => [],
        'messages' => [],
        'notifications' => [],
    ];
}
