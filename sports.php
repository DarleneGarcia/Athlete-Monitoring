<?php
header("Content-Type: application/json");

$input = file_get_contents("php://input");
$json = json_decode($input, true);
$action = $_GET['action'] ?? ($json['action'] ?? 'saves');

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "athlete_db";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    if ($action === "deletes") {
        if (empty($json['sportid'])) {
            echo json_encode(["status" => "fail", "data" => ["title" => "Missing sport ID for deletion."]]);
            exit;
        }

        $stmt = $conn->prepare("DELETE FROM sports WHERE sportid = :sportid");
        $stmt->execute([':sportid' => $json['sportid']]);
        echo json_encode(["status" => "success"]);

    } elseif ($action === "updates") {
        $requiredFields = ['sportid', 'sportname', 'sporttype', 'sportdes'];
        foreach ($requiredFields as $field) {
            if (!isset($json[$field]) || empty($json[$field])) {
                echo json_encode([ "status" => "fail", "data" => ["title" => "Missing or empty field: $field"] ]);
                exit;
            }
        }

        $update = $conn->prepare("UPDATE sports SET 
            sportname = :sportname,
            sporttype = :sporttype,
            sportdes = :sportdes
            WHERE sportid = :sportid");

        $update->execute([
            ':sportid' => $json['sportid'],
            ':sportname' => $json['sportname'],
            ':sporttype' => $json['sporttype'],
            ':sportdes' => $json['sportdes']
        ]);

        echo json_encode(["status" => "success", "data" => ["title" => "Record updated successfully."]]);

    } elseif ($action === "displays") {
        if (isset($_GET['id']) && !empty($_GET['id'])) {
            $stmt = $conn->prepare("SELECT * FROM sports WHERE sportid = :sportid");
            $stmt->execute([':sportid' => $_GET['id']]);
        } else {
            $stmt = $conn->query("SELECT * FROM sports");
        }

        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($results);

    } elseif ($action === "saves") {
        $requiredFields = ['sportid', 'sportname', 'sporttype', 'sportdes'];
        foreach ($requiredFields as $field) {
            if (!isset($json[$field]) || empty($json[$field])) {
                echo json_encode([ "status" => "fail", "data" => ["title" => "Missing or empty field: $field"] ]);
                exit;
            }
        }

        $stmt = $conn->prepare("SELECT COUNT(*) as numRecords FROM sports WHERE sportid = :sportid");
        $stmt->bindParam(':sportid', $json['sportid']);
        $stmt->execute();
        $count = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($count['numRecords'] == 0) {
            $insert = $conn->prepare("INSERT INTO sports 
                (sportid, sportname, sporttype, sportdes)
                VALUES
                (:sportid, :sportname, :sporttype, :sportdes)");

            $insert->execute([
                ':sportid' => $json['sportid'],
                ':sportname' => $json['sportname'],
                ':sporttype' => $json['sporttype'],
                ':sportdes' => $json['sportdes']
            ]);

            echo json_encode(["status" => "success", "data" => ["title" => "Record saved successfully."]]);

        } else {
            echo json_encode(["status" => "fail", "data" => ["title" => "Sport ID already exists."]]);
        }

    }
    
} catch (PDOException $e) {
    echo json_encode(["status" => "fail", "data" => ["title" => "Connection failed: " . $e->getMessage()]]);
}
?>
