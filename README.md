# Pulse - Task Management App

Aplikasi manajemen tugas ringan untuk tim kecil dengan arsitektur frontend-backend yang terpisah.

## 🏗️ Arsitektur Project

```
pulse-project/
├── pulse_frontend/          ← Flutter Frontend
│   ├── lib/
│   │   ├── main.dart
│   │   ├── models/
│   │   ├── services/
│   │   ├── screens/
│   │   └── config/
│   ├── assets/
│   └── pubspec.yaml
│
├── pulse_backend/           ← Node.js Backend API
│   ├── data/
│   │   └── users.json
│   ├── routes/
│   │   └── auth.js
│   ├── utils/
│   │   └── bcrypt.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md               ← File ini
```

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd pulse_backend
npm install
npm run dev
# Server berjalan di http://localhost:3000
```

### 2. Frontend Setup
```bash
cd pulse_frontend
flutter pub get
flutter run -d chrome
# App berjalan di browser
```

## 🔐 Default Login

**Admin:**
- Email: `admin@example.com`
- Password: `password`

**User:**
- Email: `user@example.com`
- Password: `password`

## 📱 Fitur Aplikasi

### Frontend (Flutter)
- ✅ Splash Screen dengan auto-navigation
- ✅ Login screen dengan validasi
- ✅ Home screen dengan daftar tugas
- ✅ Task detail screen
- ✅ Profile screen dengan logout
- ✅ State management dengan Provider
- ✅ Persistent login dengan SharedPreferences

### Backend (Node.js + Express)
- ✅ RESTful API endpoints
- ✅ JWT authentication
- ✅ Password encryption dengan bcrypt
- ✅ File-based database (JSON)
- ✅ CORS support
- ✅ Error handling
- ✅ Input validation

## 🛠️ Tech Stack

### Frontend
- **Flutter** - Cross-platform framework
- **Provider** - State management
- **SharedPreferences** - Local storage
- **Material 3** - UI design system

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin requests

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update user profile |

## 🔄 Development Workflow

### Backend Development
```bash
cd pulse_backend
npm run dev  # Auto-restart dengan nodemon
```

### Frontend Development
```bash
cd pulse_frontend
flutter run -d chrome  # Hot reload enabled
```

### Testing API
```bash
# Health check
curl http://localhost:3000/api/health

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'
```

## 🚀 Deployment

### Backend
- Deploy ke Heroku, Railway, atau VPS
- Set environment variables
- Gunakan database production (MongoDB/PostgreSQL)

### Frontend
- Web: `flutter build web`
- Android: `flutter build apk`
- Windows: `flutter build windows`

## 📝 Next Steps

### Planned Features
- [ ] Task CRUD operations
- [ ] Real-time notifications
- [ ] Team collaboration
- [ ] File attachments
- [ ] Task categories
- [ ] Dashboard analytics

### Technical Improvements
- [ ] Database migration (MongoDB/PostgreSQL)
- [ ] API documentation (Swagger)
- [ ] Unit & integration tests
- [ ] CI/CD pipeline
- [ ] Docker containerization
- [ ] Logging & monitoring

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

Jika ada pertanyaan atau issue:
- Buat issue di GitHub repository
- Email: support@pulse-app.com
- Documentation: [Wiki](https://github.com/pulse-app/wiki)

---

**Pulse** - Detak tugas yang selalu terlihat ❤️