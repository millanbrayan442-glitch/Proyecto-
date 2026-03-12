<?php
// descargar.php - Versión para archivo ZIP

$archivo = "REGLAMENTO.pdf";

// Verificar si el archivo existe
if (file_exists($archivo)) {
    // Cabeceras para forzar descarga
    header('Content-Description: File Transfer');
    header('Content-Type: application/pdf');
    header('Content-Disposition: attachment; filename="REGLAMENTO.pdf"');
    header('Content-Transfer-Encoding: binary');
    header('Expires: 0');
    header('Cache-Control: must-revalidate, post-check=0, pre-check=0');
    header('Pragma: public');
    header('Content-Length: ' . filesize($archivo));
    
    // Limpiar buffer
    ob_clean();
    flush();
    
    // Enviar archivo
    readfile($archivo);
    exit;
} else {
    // Mensaje de error si no existe
    echo '<!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Error</title>
        <style>
            body { font-family: Arial; text-align: center; padding: 50px; background: #f4f4f4; }
            .error { background: #dc3545; color: white; padding: 20px; border-radius: 10px; }
            a { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
        </style>
    </head>
    <body>
        <div class="error">
            <h1>❌ Error</h1>
            <p>El archivo REGLAMENTO.pdf no existe.</p>
        </div>
        <a href="index.html">← Volver al inicio</a>
    </body>
    </html>';
}
?>