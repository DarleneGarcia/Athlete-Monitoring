<?php
header("Content-Type: application/json");

// Read the JSON payload sent from the frontend
$json = json_decode(file_get_contents("php://input"), true);
$action = $json['action'] ?? 'insert'; // Default to insert if no action is provided

// Required fields for the form submission
$requiredFields = ['idnumber', 'sportid', 'eventname', 'coach', 'rank', 'remarks', 'schoolyr', 'semester'];
foreach ($requiredFields as $field) {
    if (empty($json[$field])) {
        echo json_encode(["status" => "fail", "data" => ["title" => "Missing: $field"]]);
        exit;
    }
}

try {
    // Database connection
    $pdo = new PDO("mysql:host=localhost;dbname=athlete_db", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Validate athlete ID
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM athletes WHERE idnumber = ?");
    $stmt->execute([$json['idnumber']]);
    if ($stmt->fetchColumn() == 0) {
        echo json_encode(["status" => "fail", "data" => ["title" => "Invalid Athlete ID"]]);
        exit;
    }

    // Validate sport ID
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM sports WHERE sportid = ?");
    $stmt->execute([$json['sportid']]);
    if ($stmt->fetchColumn() == 0) {
        echo json_encode(["status" => "fail", "data" => ["title" => "Invalid Sport ID"]]);
        exit;
    }

    if ($action === "insert") {
        // Check for duplicate entry for the same athlete and event
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM athletes_performance WHERE idnumber = ? AND eventname = ?");
        $stmt->execute([$json['idnumber'], $json['eventname']]);
        if ($stmt->fetchColumn() > 0) {
            echo json_encode(["status" => "fail", "data" => ["title" => "Duplicate event for this athlete."]]);
            exit;
        }

        // Insert the new athlete performance
        $stmt = $pdo->prepare("INSERT INTO athletes_performance (idnumber, sportid, eventname, coach, rank, remarks, schoolyr, semester) 
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $json['idnumber'], $json['sportid'], $json['eventname'],
            $json['coach'], $json['rank'], $json['remarks'],
            $json['schoolyr'], $json['semester']
        ]);

        echo json_encode(["status" => "success", "data" => ["idnumber" => $json['idnumber'], "eventname" => $json['eventname']]]);
    } elseif ($action === "updatep") {
        // Update the performance record for the athlete
        $stmt = $pdo->prepare("UPDATE athletes_performance SET sportid = ?, coach = ?, rank = ?, remarks = ?, schoolyr = ?, semester = ? 
                               WHERE idnumber = ? AND eventname = ?");
        $stmt->execute([
            $json['sportid'], $json['coach'], $json['rank'], $json['remarks'],
            $json['schoolyr'], $json['semester'],
            $json['idnumber'], $json['eventname']
        ]);

        echo json_encode(["status" => "success", "data" => ["idnumber" => $json['idnumber'], "eventname" => $json['eventname']]]);
    }

} catch (PDOException $e) {
    // Handle errors in database operations
    echo json_encode(["status" => "fail", "data" => ["title" => "DB Error: " . $e->getMessage()]]);
}
?>
