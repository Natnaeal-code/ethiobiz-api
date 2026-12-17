# EthioBiz - Smart Business Management System

## 1. Project Overview

EthioBiz is a lightweight business management REST API built with NestJS and TypeScript. It is designed to help small businesses manage products, inventory, sales, and basic business reports through a secure backend system.

The project demonstrates backend development concepts including authentication, authorization, validation, middleware, guards, interceptors, exception handling, file uploads, real-time communication, AI integration, and API testing.

The application currently uses in-memory data storage instead of a database.

## 2. Key Features

- User registration and JWT authentication.
- Owner and employee accounts.
- Owner-only employee account creation.
- Product creation, viewing, updating, and deletion.
- Product image uploads with file validation and image processing.
- Inventory tracking and stock adjustments.
- Sales recording and automatic stock deduction.
- Basic business reports.
- AI-powered business insights using Google Gemini.
- Real-time inventory updates using WebSockets and Socket.IO.
- Request validation and centralized error handling.
- Rate limiting and HTTP security headers.

## 3. Technologies Used

- Node.js
- NestJS
- TypeScript
- JWT (JSON Web Tokens)
- Argon2 password hashing
- Google Gemini API
- @google/genai
- @nestjs/config
- class-validator
- class-transformer
- Socket.IO
- Sharp
- Helmet
- Vitest
- Postman

## 4. Project Architecture

The application follows NestJS modular architecture.

The main modules are:

- Auth Module: Handles user registration, login, and authentication.
- Users Module: Handles employee account creation.
- Products Module: Handles product management and image uploads.
- Inventory Module: Handles stock information and stock adjustments.
- Sales Module: Handles sales transactions and stock deduction.
- Reports Module: Provides business reports.
- AI Module: Uses Google Gemini to analyze business reports and generate insights.

Common application components include:

- Request ID Middleware
- JWT Authentication Guard
- Roles Guard
- Global Validation Pipe
- Logging Interceptor
- Global Exception Filter
- Security Configuration

Controllers handle incoming HTTP requests, while services contain the application's business logic.

## 5. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Google Gemini API key

### Clone the Repository

git clone https://github.com/Natnaeal-code/ethiobiz-api.git
cd ethiobiz-api

### Install Dependencies

npm install

### Configure Environment Variables

Create a .env file in the project root directory.

Add the following configuration:

JWT_SECRET=your_strong_secret_key
PORT=3000
CORS_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key

Replace the JWT secret with a strong, private value.

Obtain a Gemini API key through Google AI Studio and add it to the GEMINI_API_KEY variable.

Never commit your actual .env file or API key to GitHub.

### Run the Application

Development mode:

npm run start:dev

Build the application:

npm run build

Production mode:

npm run start:prod

The API runs at:

http://localhost:3000

## 6. Environment Variables

- JWT_SECRET: Secret used to sign and verify JWT tokens.
- PORT: Port on which the API runs.
- CORS_ORIGIN: Allowed browser origin for cross-origin requests.
- GEMINI_API_KEY: API key used to access Google Gemini.

A .env.example file is included to show the required environment variable names without exposing actual secrets.

## 7. Authentication and Authorization

EthioBiz uses JWT authentication to protect private API endpoints.

### Registration

The first registered account automatically becomes the owner.

Public registration is closed after the first account has been created.

### Login

Users authenticate using their email and password.

Passwords are securely hashed using Argon2.

After successful login, the API returns an access token.

The access token expires after 15 minutes.

### Employee Management

Only an authenticated owner can create employee accounts.

Both owner and employee accounts can access the currently authenticated product, inventory, sales, and reports endpoints under the application's current authorization rules.

## 8. API Endpoints

All private endpoints require a valid JWT access token.

Include the token in the request header:

Authorization: Bearer YOUR_ACCESS_TOKEN

### Authentication

POST /auth/register - Register the first owner (Public).
POST /auth/login - Login and receive an access token (Public).
GET /auth/profile - Get the authenticated user's profile (Authenticated).

### Users

POST /users/employees - Create an employee account (Owner only).

### Products

POST /products - Create a product (Authenticated).
GET /products - Get all products (Authenticated).
GET /products/:id - Get a product by ID (Authenticated).
POST /products/:id/image - Upload a product image (Authenticated).
PATCH /products/:id - Update a product (Authenticated).
DELETE /products/:id - Delete a product (Authenticated).

### Inventory

GET /inventory - Get inventory information (Authenticated).
GET /inventory/:productId - Get inventory for a product (Authenticated).
PATCH /inventory/:productId/adjust - Adjust product stock (Authenticated).

### Sales

POST /sales - Record a sale (Authenticated).
GET /sales - Get all sales (Authenticated).
GET /sales/:id - Get a sale by ID (Authenticated).

### Reports

GET /reports - Get business reports (Authenticated).

### AI Business Insights

GET /ai/business-insights - Generate AI-powered business insights using the latest business report (Authenticated).

The AI feature analyzes available sales and inventory information and provides:

- A summary of business performance.
- Sales insights.
- Inventory and stock observations.
- Practical business recommendations.

The AI prompt specifies Ethiopian Birr (ETB) as the currency and instructs the model to use only the supplied business figures.

## 9. Product Image Upload

The application supports product image uploads.

The upload endpoint is:

POST /products/:id/image

The image must be sent as multipart/form-data using the field name:

image

Supported image formats:

- JPEG
- PNG
- WebP

Maximum upload size: 2 MB.

The application checks the actual file type rather than relying only on the file extension.

Sharp is used to:

- Automatically correct image orientation.
- Resize images within 1200 x 1200 pixels.
- Convert uploaded images to WebP.
- Compress images using WebP quality settings.

Uploaded images are stored in the uploads/products directory and served through the /uploads route.

Uploaded files are excluded from Git tracking.

## 10. Real-Time Inventory Updates

EthioBiz uses WebSockets with Socket.IO to provide real-time inventory updates.

When a product's stock is adjusted through the inventory adjustment endpoint, the server emits an event named:

stockUpdated

The event includes:

- productId
- name
- quantity
- message

Connected clients can listen for this event and receive updated stock information without repeatedly requesting the API.

The current implementation broadcasts the event to all connected Socket.IO clients.

This feature is triggered by manual inventory adjustments. Sales transactions do not currently emit this event.

## 11. AI Integration

EthioBiz integrates Google Gemini through the official @google/genai SDK.

The AI service retrieves business information from the Reports Module and sends it to Gemini for analysis.

The integration includes:

- API key configuration through environment variables.
- A 30-second request timeout.
- A prompt designed for small businesses in Ethiopia.
- Instructions to use ETB for monetary values.
- Instructions to avoid inventing missing business information.
- A generic service-unavailable response when the AI provider fails.
- Server-side logging for troubleshooting.

The application does not store the Gemini API key in source code.

The AI feature depends on an available internet connection and Google's Gemini API service.

## 12. Request Validation and Error Handling

The application uses NestJS ValidationPipe globally with the following options:

- whitelist: Identifies properties not declared in the DTOs.
- forbidNonWhitelisted: Rejects requests containing unexpected properties.
- transform: Converts incoming values into the expected DTO types.

DTO validation is implemented using class-validator and class-transformer.

A global exception filter provides consistent error responses containing:

- statusCode
- timestamp
- path
- message

Internal exception details and stack traces are not included in HTTP error responses.

## 13. Security Features and Threat Mitigation

EthioBiz implements several security measures to protect the application.

Potential Threat: Unauthorized API access
Security Measure: JWT authentication guards.

Potential Threat: Unauthorized employee creation
Security Measure: Owner-only role-based authorization.

Potential Threat: Password exposure
Security Measure: Argon2 password hashing.

Potential Threat: Invalid or unexpected input
Security Measure: DTO validation and whitelist enforcement.

Potential Threat: Excessive requests
Security Measure: Global rate limiting.

Potential Threat: Browser-based security risks
Security Measure: Helmet security headers.

Potential Threat: Unauthorized cross-origin access
Security Measure: Configured CORS policy.

Potential Threat: Malicious file uploads
Security Measure: File size limits and actual file-type validation.

Potential Threat: Unsafe uploaded images
Security Measure: Sharp image processing.

Potential Threat: Secret exposure
Security Measure: Environment variables and Git ignore rules.

Potential Threat: Internal error information leakage
Security Measure: Global exception filter with safe responses.

The global rate limit is 10 requests per 60 seconds.

The .env file must never be committed to the repository.

## 14. Testing

The project uses Vitest for automated testing.

Run all tests:

npm test

Run tests in watch mode:

npm run test:watch

Run test coverage:

npm run test:cov

Build the project:

npm run build

Run lint checks:

npm run lint

Postman is used to manually test API endpoints, authentication, authorization, validation, file uploads, AI business insights, and Socket.IO communication.

## 15. Data Storage

The current version uses in-memory arrays and objects to store application data.

This means that application data is reset when the server restarts.

Uploaded product images are stored as files in the uploads directory.

A database can be integrated in a future version to provide persistent data storage.

## 16. Future Improvements

Possible future improvements include:

- Database integration for persistent data storage.
- Customer and supplier management.
- Expense tracking.
- More advanced business reporting.
- Email notifications.
- A frontend dashboard.
- More detailed role-based permissions.

## 17. Author

Developed as a backend capstone project using NestJS and TypeScript.

## 18. License

This project is developed for educational purposes.