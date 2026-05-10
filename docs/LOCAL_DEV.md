# Direct Roots: Local Development Runbook

This guide provides the exact steps to run the Direct Roots platform locally using Java Spring Boot, React, and PostgreSQL.

## 1. Prerequisites
- **Java 17+** Installed
- **Node.js (v18+)** & npm Installed
- **PostgreSQL 16** Running on `localhost:5432`
- **Gradle** (or use the provided wrapper)

## 2. Database Setup
1. Open **pgAdmin4**.
2. Create a new database named `roots`.
3. Ensure your `.env` file (at project root) contains:
   ```env
   DATABASE_URL=jdbc:postgresql://localhost:5432/roots
   DATABASE_USER=postgres
   DATABASE_PASS=your_password
   ```

## 3. Starting the Backend (Java Spring Boot)
Open a terminal in the `/backend` directory.

### IMPORTANT: Maven Wrapper Initialization
If you are running the project for the first time locally and `mvnw.cmd` fails because of a missing `maven-wrapper.jar`:
1. Ensure you have Maven installed (`mvn -version`).
2. Run the following command in the `/backend` folder:
   ```powershell
   mvn wrapper:wrapper
   ```
   This will correctly generate the binary `maven-wrapper.jar` which is not included in the text-based source export.

### Running the App
```powershell
# Windows
.\mvnw.cmd spring-boot:run

# macOS/Linux
chmod +x mvnw
./mvnw spring-boot:run
```
The backend will start on `http://localhost:8080`.

## 4. Starting the Frontend (React + Proxy)
Open a separate terminal in the project root:
```bash
# Install dependencies if first time
npm install

# Start the dev server (includes the Express proxy)
npm run dev
```
The application will be accessible at `http://localhost:3000`.

## 5. Verification & Testing
- **Health Check**: Visit `http://localhost:3000/api/health` to verify the proxy is communicating with the Java backend.
- **pgAdmin Inspection**: 
  - Refresh the `roots` database.
  - Tables like `users`, `farmer_profiles`, and `products` should be auto-created by Hibernate.
- **Sample Flow**:
  1. Register a new user via the UI.
  2. Check the `users` table in PostgreSQL to verify the BCrypt hashed password and UUID generation.
  3. Log in to receive a JWT, stored in `localStorage`.

## 6. Common Troubleshooting
- **Proxy Error**: If the frontend says "Java Backend not reachable", ensure Spring Boot is running on port 8080.
- **DB Connection Fail**: Verify your PostgreSQL credentials and that the `roots` database exists.
- **Port Conflicts**: Ensure ports 3000 and 8080 are not occupied by other services.
