<?php

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isset($_GET['q']) && !empty($_GET['q'])) {
        $cityName = urlencode($_GET['q']);
    } else {
        // Set the default city if 'q' parameter is missing or empty
        $cityName = "Darwin";
    }

    $apiKey = '0d8b096e95ad44c0a533520e90232fc3';
    $apiEndpoint = "https://api.openweathermap.org/data/2.5/weather?q={$cityName}&appid=0d8b096e95ad44c0a533520e90232fc3&units=metric";

    // Perform API request
    $response = file_get_contents($apiEndpoint);
    $data = json_decode($response, true);

    // Check if the request was successful
    if ($data && isset($data['cod']) && $data['cod'] === 200) {
        // Send the weather data as JSON response
        http_response_code(200);
        header('Content-Type: application/json');
        echo json_encode($data);
    } else {
        // Send an error response
        http_response_code(isset($data['cod']) ? $data['cod'] : 500);
        header('Content-Type: application/json');
        echo json_encode($data);
    }
} else {
    // Send an error response for unsupported HTTP method
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['message' => 'Method Not Allowed']);
}

?>
