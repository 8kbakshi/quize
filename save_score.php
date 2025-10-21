<?php
// Show all PHP errors (for debugging — turn off in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Database credentials
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "quiz_db";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get POST data
$user_name = $_POST['username'] ?? '';
$user_score = $_POST['score'] ?? '';

// Validate
if ($user_name === '' || $user_score === '') {
    die("Missing username or score.");
}

// Prepare and bind
$stmt = $conn->prepare("INSERT INTO scores (name, score) VALUES (?, ?)");
$stmt->bind_param("si", $user_name, $user_score);

// Execute and respond
if ($stmt->execute()) {
    echo "Score saved successfully!";
} else {
    echo "Error: " . $stmt->error;
}

// Close connections
$stmt->close();
$conn->close();
?>
