# Kafka Real-Time Admin Dashboard POC

A full-stack Proof of Concept (POC) demonstrating real-time monitoring and administrative capabilities over an Apache Kafka cluster. It uses a **Spring Boot** backend to interact with Kafka via `AdminClient`, `KafkaProducer`, `KafkaConsumer`, and `KafkaStreams`, paired with a reactive **Angular 17+** frontend to visualize metrics and manage topics.

## 🌟 Key Features
- **Topics Management**: Create, view, and delete Kafka topics directly from the UI.
- **Traffic Simulator**: Manually trigger mock events (Success or Failure) to simulate real-world traffic.
- **Dead Letter Queue (DLQ)**: Failed events are automatically retried and then routed to a Dead Letter Queue (`events-dlt`), demonstrating fault-tolerance.
- **Real-Time Metrics via Kafka Streams**: Uses Kafka Streams state-stores to maintain a live aggregation of successful and failed events.
- **Consumer Lag Visualization**: Polls consumer offsets to identify and visualize partition processing lag in real time.
- **JWT Security**: Secures all backend administrative APIs using stateless token-based authentication.

---

## 🛠️ Technology Stack
- **Backend**: Java 17, Spring Boot 3, Spring Kafka, Kafka Streams, Spring Security (JWT)
- **Frontend**: Angular 17+ (Standalone Components), RxJS for data polling, Vanilla CSS for styling
- **Infrastructure**: Docker, Docker-compose (Bitnami Kafka & Zookeeper)
- **Testing**: Postman

---

## 📋 Prerequisites
Before you begin, ensure you have the following installed on your machine:
1. **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** (to run Kafka and Zookeeper)
2. **[Java 17](https://adoptium.net/)** (to run the Spring Boot backend)
3. **[Apache Maven](https://maven.apache.org/)** (to compile the backend)
4. **[Node.js (v18+) & NPM](https://nodejs.org/)** (to run the Angular frontend)

---

## 🚀 Getting Started

Follow these steps to run the complete stack locally.

### Step 1: Start the Kafka Infrastructure
We use Docker to spin up the local Kafka cluster quickly.
1. Open a terminal in the root of the project (`/home/nashtech/Documents/Kafka POC`).
2. Run the following command:
   ```bash
   docker-compose up -d
   ```
3. Check that the containers are running cleanly. Kafka will be available on `localhost:9092`.

### Step 2: Start the Spring Boot Backend
1. Open a new terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application using Maven:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
3. The backend will expose its REST APIs securely at `http://localhost:8080`.

### Step 3: Start the Angular Frontend
1. Open a third terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the necessary node dependencies:
   ```bash
   npm install
   ```
3. Start the Angular development server:
   ```bash
   npm start
   ```
4. The frontend UI will be hosted at `http://localhost:4200`.

---

## 📖 How to Use the Application

1. **Log In**: 
   - Navigate your browser to [http://localhost:4200/login](http://localhost:4200/login).
   - Use the default POC credentials to gain access:
     - **Username**: `admin`
     - **Password**: `admin123`
     
2. **Manage Topics**: 
   - Use the "Topics Management" panel on the left side of the dashboard.
   - You will see internal topics and the `events` topic (created automatically when you simulate traffic).
   - You can create new topics explicitly setting their name, or delete unused ones.

3. **Simulate Traffic**:
   - In the "Traffic Simulator" panel, click **Trigger Success Event**. This sends a mock request.
   - Click **Trigger Failure Event (DLQ)**. This sends a bad request that intentionally throws an exception in the consumer, demonstrating Spring Kafka's retry behavior and subsequent failover to a DLQ topic.

4. **View Live Metrics**:
   - In the "Live Metrics" panel on the right, observe the real-time increments in the Successful, Failed, and Total request counters powered by Kafka Streams!
   - Observe the "Consumer Lag" table to see exactly how far behind the consumer group (`events-group`) is per partition. 

---

## 🧪 Testing the APIs with Postman
If you'd rather interact with the backend programmatically instead of the UI, use the provided Postman collection.

1. Open Postman.
2. Click **Import** and select the `Kafka_Dashboard_Postman.json` file found in the root directory of this repository.
3. The collection is pre-configured with the endpoints:
   - `Auth - Login` (Generates JWT)
   - `Metrics - Live`
   - `Events - Simulate Success`
   - `Events - Simulate Failure`
   - `Admin - Topics List`
   - `Admin - Create Topic`
