<?php
header("Content-Type: application/json");

$input = file_get_contents("php://input");
$json = json_decode($input, true);
$action = $_GET['action'] ?? ($json['action'] ?? 'save');

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "athlete_db";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // SAVE
    if ($action === "save") {
        $requiredFields = ['idnumber', 'lastname', 'firstname', 'middlename', 'address', 'course', 'yearlevel', 'bdate', 'gender'];
        foreach ($requiredFields as $field) {
            if (!isset($json[$field]) || empty($json[$field])) {
                echo json_encode(["status" => "fail", "data" => ["title" => "Missing or empty field: $field"]]);
                exit;
            }
        }

        $stmt = $conn->prepare("SELECT COUNT(*) as numRecords FROM athletes WHERE idnumber = :idnumber");
        $stmt->bindParam(':idnumber', $json['idnumber']);
        $stmt->execute();
        $count = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($count['numRecords'] == 0) {
            $insert = $conn->prepare("INSERT INTO athletes 
                (idnumber, lastname, firstname, middlename, address, course, yearlevel, bdate, gender)
                VALUES
                (:idnumber, :lastname, :firstname, :middlename, :address, :course, :yearlevel, :bdate, :gender)");
            $insert->execute($json);
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "fail", "data" => ["title" => "Record already exists."]]);
        }

    // DELETE
    } elseif ($action === "delete") {
        if (empty($json['idnumber'])) {
            echo json_encode(["status" => "fail", "data" => ["title" => "Missing ID number for deletion."]]);
            exit;
        }
        $stmt = $conn->prepare("DELETE FROM athletes WHERE idnumber = :idnumber");
        $stmt->execute([':idnumber' => $json['idnumber']]);
        echo json_encode(["status" => "success"]);

    // UPDATE
    } elseif ($action === "update") {
        $requiredFields = ['idnumber', 'firstname', 'middlename', 'lastname', 'address', 'course', 'yearlevel', 'bdate', 'gender'];
        foreach ($requiredFields as $field) {
            if (!isset($json[$field]) || trim($json[$field]) === '') {
                echo json_encode(["status" => "fail", "data" => ["title" => "Missing or empty field: $field"]]);
                exit;
            }
        }

        $update = $conn->prepare("UPDATE athletes SET
            lastname = :lastname,
            firstname = :firstname,
            middlename = :middlename,
            address = :address,
            course = :course,
            yearlevel = :yearlevel,
            bdate = :bdate,
            gender = :gender
            WHERE idnumber = :idnumber");

        $update->execute([
            ':idnumber' => $json['idnumber'],
            ':lastname' => $json['lastname'],
            ':firstname' => $json['firstname'],
            ':middlename' => $json['middlename'],
            ':address' => $json['address'],
            ':course' => $json['course'],
            ':yearlevel' => $json['yearlevel'],
            ':bdate' => $json['bdate'],
            ':gender' => $json['gender'],
        ]);

        echo json_encode(["status" => "success", "data" => ["title" => "Record updated successfully"]]);

    // DISPLAY
    } elseif ($action === "display") {
        if (isset($_GET['id']) && !empty($_GET['id'])) {
            $stmt = $conn->prepare("SELECT * FROM athletes WHERE idnumber = :id");
            $stmt->execute([':id' => $_GET['id']]);
        } else {
            $stmt = $conn->query("SELECT * FROM athletes");
        }

        $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($data);
    }
    elseif ($action === 'get_athletes_dropdown') {
        // Fetch athletes for the dropdown
        $stmt = $pdo->prepare("SELECT idnumber, fullname FROM athletes");
        $stmt->execute();
        $athletes = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["data" => $athletes]);
    } else {
        echo json_encode(["status" => "fail", "data" => ["title" => "Invalid action"]]);
    }

} catch (PDOException $e) {
    echo json_encode(["status" => "fail", "data" => ["title" => "DB Error: " . $e->getMessage()]]);
}
?>
