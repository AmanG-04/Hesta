# Healthcare API Test Examples

## Test using PowerShell or any HTTP client

### 1. Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/health" -Method GET
```

### 2. Register User
```powershell
$registerBody = @{
    name = "John Doe"
    email = "john.doe@example.com"
    password = "securepassword123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method POST -Body $registerBody -ContentType "application/json"
```

### 3. Login User
```powershell
$loginBody = @{
    email = "john.doe@example.com"
    password = "securepassword123"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method POST -Body $loginBody -ContentType "application/json"
$token = $loginResponse.data.token
```

### 4. Create Patient (Replace TOKEN with actual JWT from login)
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$patientBody = @{
    name = "Jane Smith"
    email = "jane.smith@example.com"
    phone = "+1234567890"
    address = "123 Main St, City, State"
    dateOfBirth = "1990-05-15"
    gender = "Female"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/patients" -Method POST -Body $patientBody -ContentType "application/json" -Headers $headers
```

### 5. Create Doctor
```powershell
$doctorBody = @{
    name = "Dr. Michael Johnson"
    email = "dr.johnson@hospital.com"
    phone = "+1234567891"
    specialization = "Cardiology"
    experience = 15
    address = "456 Medical Center Dr"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/doctors" -Method POST -Body $doctorBody -ContentType "application/json" -Headers $headers
```

### 6. Get All Patients
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/patients" -Method GET -Headers $headers
```

### 7. Get All Doctors
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/doctors" -Method GET -Headers $headers
```

### 8. Assign Doctor to Patient (Replace IDs with actual values)
```powershell
$mappingBody = @{
    patientId = 1
    doctorId = 1
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/mappings" -Method POST -Body $mappingBody -ContentType "application/json" -Headers $headers
```

### 9. Get All Mappings
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/mappings" -Method GET -Headers $headers
```

## Alternative: Using curl (if available)

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john.doe@example.com","password":"securepassword123"}'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john.doe@example.com","password":"securepassword123"}'
```

### Create Patient (Replace TOKEN with actual JWT)
```bash
curl -X POST http://localhost:3000/api/patients \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"name":"Jane Smith","email":"jane.smith@example.com","phone":"+1234567890","address":"123 Main St","dateOfBirth":"1990-05-15","gender":"Female"}'
```

## Using Postman or Thunder Client

1. Import the following as a collection
2. Set up environment variables for base_url and token
3. Test each endpoint systematically

Base URL: `http://localhost:3000`

### Collection Structure:
- Authentication
  - POST `/api/auth/register`
  - POST `/api/auth/login`
- Patients
  - POST `/api/patients`
  - GET `/api/patients`
  - GET `/api/patients/:id`
  - PUT `/api/patients/:id`
  - DELETE `/api/patients/:id`
- Doctors
  - POST `/api/doctors`
  - GET `/api/doctors`
  - GET `/api/doctors/:id`
  - PUT `/api/doctors/:id`
  - DELETE `/api/doctors/:id`
- Mappings
  - POST `/api/mappings`
  - GET `/api/mappings`
  - GET `/api/mappings/:patient_id`
  - DELETE `/api/mappings/:id`
