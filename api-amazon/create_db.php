<?php
try {
    $db = new PDO('mysql:host=127.0.0.1;port=3307', 'root', '');
    $db->exec('CREATE DATABASE IF NOT EXISTS api_amazon');
    echo "DB api_amazon created gracefully.\n";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
