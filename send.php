<?php
// ==================
// CONFIGURATION DB
// ==================
$host = "localhost";
$dbname = "Form";   // nom de ta base
$user = "root";        // XAMPP par défaut
$pass = "";            // XAMPP par défaut

// ==================
// CONNEXION PDO
// ==================
try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $user,
        $pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );
} catch (PDOException $e) {
    die("Erreur connexion base de données : " . $e->getMessage());
}

// ==================
// TRAITEMENT FORMULAIRE
// ==================
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Sécurisation des données
    $nom = trim($_POST['nom'] ?? '');
    $postnom = trim($_POST['postnom'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $contact = trim($_POST['contact'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $message = trim($_POST['message'] ?? '');
    $service = trim($_POST['service'] ?? '');

    // Vérification minimale
    if (
        empty($nom) || empty($postnom) || empty($email) ||
        empty($contact) || empty($description) || empty($service)
    ) {
        die("❌ Tous les champs obligatoires doivent être remplis.");
    }

    // ==================
    // INSERTION
    // ==================
    $sql = "INSERT INTO demandes
            (nom, postnom, email, contact, description, message, service)
            VALUES (:nom, :postnom, :email, :contact, :description, :message, :service)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':nom' => htmlspecialchars($nom),
        ':postnom' => htmlspecialchars($postnom),
        ':email' => htmlspecialchars($email),
        ':contact' => htmlspecialchars($contact),
        ':description' => htmlspecialchars($description),
        ':message' => htmlspecialchars($message),
        ':service' => htmlspecialchars($service)
    ]);

    // ==================
    // REDIRECTION SUCCÈS
    // ==================
    header("Location: success.html");
    exit();
}

// Sécurité : accès direct interdit
header("Location: index.html");
exit();
