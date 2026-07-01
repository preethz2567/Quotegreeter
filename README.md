# QuoteGreeter

A two-service microservice demo: a Flask service that serves random quotes, and a Node.js service that calls it and wraps the result with a time-based greeting.

## Purpose

This project was built to practice core microservice concepts hands-on:
- Splitting an application into independently runnable services with a clear ownership boundary
- Making one service call another over HTTP (not just two unrelated toy apps)
- Handling failure gracefully when a downstream service is unavailable
- Containerizing each service independently with Docker, then orchestrating them with Docker Compose

## Architecture

The project consists of two independent services:

1. **Quotes Service (Flask / Python)**
   - Serves random programming quotes.
   - Runs on port 5001.
   
2. **Greeter Service (Express / Node.js)**
   - Calls the Quotes Service to fetch a quote over HTTP.
   - Combines the quote with a time-based greeting (e.g., "Good morning!").
   - Handles errors gracefully if the Quotes Service is unreachable (returns a 502 status).
   - Runs on port 3000 (mapped to 3002 via Docker).

Both services are containerized using Docker and orchestrated together using `docker-compose`.

## How to Run

### Prerequisites
- [Docker](https://www.docker.com/) and Docker Compose installed on your machine.

### Running locally with Docker Compose

1. Clone the repository:
   ```bash
   git clone https://github.com/preethz2567/Quotegreeter.git
   cd Quotegreeter
   ```

2. Start the services using Docker Compose:
   ```bash
   docker-compose up --build
   ```

3. Access the Greeter Service in your browser or via cURL:
   ```bash
   curl http://localhost:3002/greeting
   ```
   
   *Example Output:*
   ```json
   {
     "greeting": "Good morning!",
     "quote": "Make it work, then make it right, then make it fast.",
     "author": "Kent Beck"
   }
   ```
