# CodeAlpha_urlshortener




# 🌐 Microservice Documentation: Dynamic URL Shortener

## ## 1. Technical Project Definition

The URL Shortener is a lightweight utility service engineered to compress long, complex, or query-heavy web URLs into ultra-short, highly performant unique tokens. When an end-user hits the shortened endpoint link, the backend intercepts the unique tracking token, matches it inside a high-speed database lookup collection, and executes a clean server-side HTTP redirection to send the user to their target landing page.

---
## Tools used to build
 1. express
 2. nanoid
 3. cors
 4. mongoose
 5. valid Url

## ## 2. Core Operational Problems It Solves

* **Data Storage and Character Limits:** Standard tracking URLs (especially with affiliate markers or analytics UTM tags) can scale up to hundreds of characters. This microservice shrinks them down into a uniform, lightweight structure that fits easily into character-restricted systems like SMS gateways, print materials, or bio links.
* **Database Pollutant Mitigation (Sanitization):** If users are allowed to submit completely arbitrary text strings, an application will quickly break or store malicious code. This project introduces structural network verification rules (`valid-url`) that instantly reject dead text, invalid domains, or malformed protocols before they can reach the database layer.
* **Collision Prevention at Scale:** Using incremental numbers or predictable keys creates collisions (overlapping data) and makes it easy for attackers to scrape your database. Integrating `nanoid` solves this by assigning randomly shuffled, cryptographically secure string keys that guarantee uniqueness across millions of writes.

---

## ## 3. Core Database Schema Design (`models/Url.js`)

The data contract for this project is optimized for speed, tracking only the necessary records to map the redirect safely:



## ## 4. Endpoint Reference & Network Execution Manual

Your application server root gateway is configured locally on: **`http://localhost:5000`**


### ### 📡 1. Generating a Short Link

* **HTTP Method:** `POST`
* **Route Endpoint:** `/shorten`
* **Access Request URL:** `http://localhost:5000/shorten`
* **Request Content-Type:** `application/json`
* **Payload Body Sample:**

```json
{
  "longUrl": "https://divacademics.netlify.app/resources/student-portal/dashboard"
}

```

* **Expected Server Response (`201 Created`):**

```json
{
  "sucess": true,
  "newUrl": {
    "urlId": "n80MwB",
    "longUrl": "https://divacademics.netlify.app/resources/student-portal/dashboard",
    "shortUrl": "http://localhost:5000/n80MwB",
    "_id": "64a7aa3d11ec1f68af634131",
    "createdAt": "2026-07-03T12:25:33.133Z"
  }
}

```

### ### 📡 2. The Redirection Gateway Route

* **HTTP Method:** `GET`
* **Route Endpoint:** `/:code` (Wildcard root parameter mapped to `getshortenUrl`)
* **Access Request URL:** `http://localhost:5000/n80MwB`
* **Payload Body Required:** None (`None` / Empty)
* **Under-the-Hood Server Action:** The router reads the parameter trailing value (`n80MwB`), calls `Url.findOne({ urlId: req.params.code })` inside the `getshortenUrl` controller, increments the `clicks` tracker by 1, and responds with an HTTP status code **`302 Found`**, forcing the client browser to instantly jump to the original destination address.