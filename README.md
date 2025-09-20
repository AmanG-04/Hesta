# Healthcare Backend API

A comprehensive healthcare backend system built with Node.js, Express.js, Prisma, and PostgreSQL. This API provides user authentication and manages patients, doctors, and their relationships securely.

## 🚀 Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Patient Management**: Full CRUD operations for patient records
- **Doctor Management**: Complete doctor profile management
- **Patient-Doctor Mapping**: Assign and manage doctor-patient relationships
- **Security**: Helmet, CORS, and rate limiting implemented
- **Database**: PostgreSQL with Prisma ORM for type-safe database operations

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## ⚙️ Installation & Setup

1. **Clone and Navigate to Project**
   ```bash
   cd healthcare-backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Update `.env` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://postgres:your_password@localhost:5432/healthcare_db?schema=public"
   JWT_SECRET="your_super_secret_jwt_key"
   JWT_EXPIRES_IN="7d"
   PORT=3000
   NODE_ENV="development"
   CORS_ORIGIN="http://localhost:3000"
   ```

4. **Database Setup**
   ```bash
   npm run db:push
   npm run db:generate
   ```

5. **Start the Server**
   ```bash
   # Development mode (with auto-restart)
   npm run dev

   # Production mode
   npm start
   ```

## 🛠️ Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:reset` - Reset database (⚠️ This will delete all data)

## 📚 API Endpoints

### Authentication APIs
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Patient Management APIs (🔒 Authentication Required)
- `POST /api/patients/` - Create new patient
- `GET /api/patients/` - Get all patients for authenticated user
- `GET /api/patients/:id` - Get specific patient details
- `PUT /api/patients/:id` - Update patient information
- `DELETE /api/patients/:id` - Delete patient record

### Doctor Management APIs (🔒 Authentication Required)
- `POST /api/doctors/` - Create new doctor
- `GET /api/doctors/` - Get all doctors (with optional search/filter)
- `GET /api/doctors/:id` - Get specific doctor details
- `PUT /api/doctors/:id` - Update doctor information
- `DELETE /api/doctors/:id` - Delete doctor record

### Patient-Doctor Mapping APIs (🔒 Authentication Required)
- `POST /api/mappings/` - Assign doctor to patient
- `GET /api/mappings/` - Get all patient-doctor mappings
- `GET /api/mappings/:patient_id` - Get all doctors for specific patient
- `DELETE /api/mappings/:id` - Remove doctor from patient

### System APIs
- `GET /health` - Health check endpoint

## 📝 API Usage Examples

### 1. Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### 2. Login User
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### 3. Create Patient (Authenticated)
```bash
POST /api/patients/
Authorization: Bearer your_jwt_token
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "phone": "+1234567890",
  "address": "123 Main St, City, State",
  "dateOfBirth": "1990-05-15",
  "gender": "Female"
}
```

### 4. Create Doctor (Authenticated)
```bash
POST /api/doctors/
Authorization: Bearer your_jwt_token
Content-Type: application/json

{
  "name": "Dr. Michael Johnson",
  "email": "dr.johnson@hospital.com",
  "phone": "+1234567891",
  "specialization": "Cardiology",
  "experience": 15,
  "address": "456 Medical Center Dr"
}
```

### 5. Assign Doctor to Patient (Authenticated)
```bash
POST /api/mappings/
Authorization: Bearer your_jwt_token
Content-Type: application/json

{
  "patientId": 1,
  "doctorId": 1
}
```

## 🗄️ Database Schema

The application uses the following main entities:

- **Users**: System users with authentication
- **Patients**: Patient records linked to users
- **Doctors**: Doctor profiles available system-wide
- **PatientDoctorMapping**: Many-to-many relationship between patients and doctors

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds for secure password storage
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Controlled cross-origin resource sharing
- **Helmet**: Security headers for Express.js
- **Input Validation**: Comprehensive request validation
- **User Authorization**: Users can only access their own patients

## 🚨 Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Authentication required or invalid
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors

All errors return in the format:
```json
{
  "success": false,
  "message": "Error description",
  "details": "Additional error details (if applicable)"
}
```

## 🧪 Testing

You can test all endpoints using:
- **Postman**: Import the provided collection (if available)
- **curl**: Command-line testing
- **Thunder Client**: VS Code extension
- **Insomnia**: API client

## 📦 Dependencies

### Production Dependencies
- `express` - Web framework
- `@prisma/client` - Database client
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT implementation
- `cors` - Cross-origin resource sharing
- `helmet` - Security headers
- `express-rate-limit` - Rate limiting
- `dotenv` - Environment variables

### Development Dependencies
- `nodemon` - Development auto-restart
- `prisma` - Database toolkit
- `@types/bcryptjs` - TypeScript types
- `@types/jsonwebtoken` - TypeScript types

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Healthcare Backend API v1.0.0** - Built with ❤️ for secure healthcare data management
