<?php
// php/conexion.php
$servidor = "localhost";
$usuario = "root";      // Usuario de XAMPP
$password = "";         // Contraseña de XAMPP (vacía)
$base_datos = "sistema_academico";

// Crear conexión
$conn = new mysqli($servidor, $usuario, $password, $base_datos);

// Verificar conexión
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// Establecer charset
$conn->set_charset("utf8");

// Iniciar sesión si no está iniciada
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
?>