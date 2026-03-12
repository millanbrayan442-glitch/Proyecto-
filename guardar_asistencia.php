<?php
header('Content-Type: application/json');
require_once 'conexion.php';

$response = ['success' => false, 'message' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id_alumno = $_POST['id_alumno'];
    $nombre_alumno = $_POST['alumno'];
    $id_maestro = $_POST['id_maestro'];
    $nombre_maestro = $_POST['maestro'];
    $grupo = $_POST['grupo'];
    $especialidad = $_POST['especialidad'];
    $id_materia = $_POST['id_materia'];
    $nombre_materia = $_POST['materia'];
    $hora_inicio = $_POST['hora_inicio'];
    $hora_fin = $_POST['hora_fin'];
    $fecha = $_POST['fecha'];
    $parcial = $_POST['parcial'];
    $estado = $_POST['estado'];
    
    $sql = "INSERT INTO asistencia 
            (id_alumno, nombre_alumno, id_profesor, nombre_maestro, grupo, especialidad, 
             id_materia, nombre_materia, hora_inicio, hora_fin, fecha, parcial, estado) 
            VALUES 
            ('$id_alumno', '$nombre_alumno', '$id_maestro', '$nombre_maestro', '$grupo', '$especialidad',
             '$id_materia', '$nombre_materia', '$hora_inicio', '$hora_fin', '$fecha', '$parcial', '$estado')";
    
    if ($conn->query($sql)) {
        $response['success'] = true;
        $response['message'] = 'Asistencia guardada';
    } else {
        $response['message'] = 'Error: ' . $conn->error;
    }
}

echo json_encode($response);
?>