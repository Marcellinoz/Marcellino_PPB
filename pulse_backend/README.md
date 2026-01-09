# Pulse Backend API

Backend API untuk aplikasi Pulse - Manajemen tugas ringan untuk tim kecil.

## 🚀 Fitur

- **Autentikasi**: Login, Register, Profile management
- **JWT Token**: Secure authentication dengan JSON Web Token
- **Password Encryption**: Menggunakan bcrypt untuk keamanan password
- **File-based Database**: Menggunakan JSON file untuk development
- **CORS Support**: Cross-origin resource sharing
- **Error Handling**: Comprehensive error handling

## 📁 Struktur Project

```
pulse_backend/
├── data/
│   └── users.json          ← Data user (disimpan di sini)
├── routes/
│   └── auth.js             ← Endpoint login & register
├── utils/
│   └── bcrypt.js           ← Enkripsi password
├── .env                    ← Konfigurasi
├── package.json
├── server.js
└── README.md
```

## 🛠️ Installation

1. **Install dependencies**
   ```bash
   cd pulse_backend
   npm install
   ```

2. **Setup environment variables**
   ```bash
   # File .env sudah tersedia dengan konfigurasi default
   # Sesuaikan jika diperlukan
   ```

3. **Start server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Health Check
- **GET** `/api/health` - Cek status server

### Authentication
- **POST** `/api/auth/login` - Login user
- **POST** `/api/auth/register` - Register user baru
- **GET** `/api/auth/profile` - Get user profile (protected)
- **PUT** `/api/auth/profile` - Update user profile (protected)

## 🔐 Authentication

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response:**
```json
{
  "message": "Login berhasil",
  "user": {
    "id": "1",
    "name": "Admin Pulse",
    "email": "admin@example.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "User Baru",
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

### Protected Routes
Untuk endpoint yang memerlukan autentikasi, sertakan token di header:

```bash
Authorization: Bearer <your-jwt-token>
```

## 👥 Default Users

File `data/users.json` sudah berisi 2 user default:

1. **Admin**
   - Email: `admin@example.com`
   - Password: `password`
   - Role: `admin`

2. **User Demo**
   - Email: `user@example.com`
   - Password: `password`
   - Role: `user`

## 🔧 Environment Variables

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=pulse_secret_key_2024_very_secure_random_string
JWT_EXPIRES_IN=7d

# CORS Configuration
FRONTEND_URL=http://localhost:3001

# Database Configuration
DATA_PATH=./data
```

## 🧪 Testing API

### Menggunakan curl:

```bash
# Health check
curl http://localhost:3000/api/health

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'

# Get profile (dengan token)
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Menggunakan Postman:
1. Import collection atau buat request manual
2. Set base URL: `http://localhost:3000`
3. Untuk protected routes, tambahkan header `Authorization: Bearer <token>`

## 🔄 Development

```bash
# Install nodemon untuk auto-restart
npm install -g nodemon

# Run development server
npm run dev
```

## 📝 Notes

- **Database**: Saat ini menggunakan file JSON untuk development. Untuk production, disarankan menggunakan database seperti MongoDB atau PostgreSQL.
- **Security**: JWT secret di .env harus diganti dengan string yang lebih secure untuk production.
- **CORS**: Konfigurasi CORS disesuaikan dengan URL frontend.
- **Logging**: Tambahkan logging library seperti Winston untuk production.

## 🚀 Deployment

Untuk deployment ke production:

1. Set environment variables yang sesuai
2. Gunakan process manager seperti PM2
3. Setup reverse proxy dengan Nginx
4. Gunakan database yang proper (bukan file JSON)

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat issue di repository ini.