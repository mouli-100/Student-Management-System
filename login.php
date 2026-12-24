<?php

$conn = new mysqli("localhost", "root", "YOUR_MYSQL_PASSWORD", "website_db");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}


$email = $_POST['email'];
$password = $_POST['password'];


$stmt = $conn->prepare("SELECT * FROM students WHERE email = ? AND password = ?");
$stmt->bind_param("ss", $email, $password);
$stmt->execute();
$result = $stmt->get_result();


if ($result->num_rows > 0) {
    echo "<h2>Login Successful! Welcome, " . htmlspecialchars($email) . "</h2>";
   
} else {
    echo "<h2>Invalid email or password.</h2>";
}

$stmt->close();
$conn->close();
?>
