# Forest Wildlife Simulation App

A Spring Boot application that simulates a thick forest environment with animated wild animals (Lion, Tiger, Elephant). This project demonstrates a full-stack Java application containerized with Docker.

## Project Overview
- **Backend**: Java 17, Spring Boot 3
- **Frontend**: HTML5, CSS3, JavaScript (Embedded SVGs for graphics)
- **Containerization**: Docker, Docker Compose
- **Port**: 5000

## Tech Stack
- **Java 17**: Core language
- **Spring Boot**: Application framework
- **Thymeleaf**: Template engine (configured, though using static resources essentially)
- **Docker**: For containerization
- **CSS3 Animations**: For animal movements and tree swaying

## Folder Structure
```
forest-wildlife-app/
├── src/
│   ├── main/
│   │   ├── java/com/forest/wildlife/
│   │   │   ├── ForestApplication.java      # Main entry point
│   │   │   └── controller/HomeController.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/style.css           # Forest styles
│   │       │   └── js/script.js            # Animal interactions
│   │       ├── templates/index.html        # Main UI
│   │       └── application.properties
├── Dockerfile                              # Multistage build definition
├── docker-compose.yml                      # Service orchestration
├── pom.xml                                 # Maven dependencies
└── README.md
```

## How to Run Locally (Java + Maven)
1. Ensure you have Java 17 installed.
2. Navigate to the project root:
   ```bash
   cd forest-wildlife-app
   ```
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   # OR if you have maven installed
   mvn spring-boot:run
   ```
4. Open your browser to `http://localhost:5000`.

## How to Run using Docker
1. Ensure Docker Desktop is running.
2. From the project root, build and start the container:
   ```bash
   docker-compose up --build
   ```
3. Wait for the logs to show "Started ForestApplication".
4. Access the app at `http://localhost:5000`.

## Features
- **Visuals**: Dense forest background with depth (parallax-like layering).
- **Animals**:
  - **Lion**: Roaming animation.
  - **Tiger**: Reverse roaming.
  - **Elephant**: Slow roaming.
- **Interaction**: Click on any animal to see a "wobble" reaction.
