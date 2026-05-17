<?php
                $servername = "localhost";
                $username = "root";
                $password = ""; 
                $database = "weather_darwin";
                
                // Create connection
                $conn = new mysqli($servername, $username, $password, $database);
                
                // Check connection
                if ($conn->connect_error) {
                    die("Connection failed: " . $conn->connect_error);
                } else {
                    //echo "Connected successfully";
                }
                
                // Create table
                $createTable = "CREATE TABLE IF NOT EXISTS weathertable (
                    id int auto_increment PRIMARY KEY,
                    cityname varchar(255) NOT NULL,
                    day_of_week varchar(255) NOT NULL,
                    day_and_date datetime,
                    weather_conditions varchar(255),
                    weather_icon varchar(255),
                    temperature decimal(5,2),
                    pressure decimal(10,2),
                    windspeed decimal(10,2),
                    humidity decimal(10,2)
                )";
                
                // Execute table creation query
                if ($conn->query($createTable) === TRUE) {
                    //echo "Table created successfully<br>";
                } else {
                    echo "Error creating table: " . $conn->error;
                }
                
                // Fetch and display the past 7 days' weather data
                $query = "SELECT * FROM weathertable WHERE cityname = 'Darwin' ORDER BY day_and_date DESC LIMIT 7";
                $result = mysqli_query($conn, $query);
                
                if ($result && mysqli_num_rows($result) > 0) {
                    $i = 1;
                    while ($row = mysqli_fetch_assoc($result)) {
                        // Format the date
                        $date = date_create($row['day_and_date']);
                        $formatted_date = date_format($date, 'Y-m-d');
                
                        // Display the weather data for each day
                        echo "<div class='day$i'>";
                        echo "<img class='weatherIcon$i' src='https://openweathermap.org/img/w/{$row['weather_icon']}.png'>";
                        echo "<p class='day{$i}date'>$formatted_date</p>";
                        echo "<p class='day{$i}weather'>{$row['weather_conditions']}</p>";
                        echo "</div>";
                
                        $i++;
                    }
                } else {
                    echo "No past weather data available.";
                }
                
                // Close connection
                $conn->close();
                ?>


