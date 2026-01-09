# Pulse Frontend

Frontend Flutter untuk aplikasi Pulse - Manajemen tugas ringan untuk tim kecil.

## 🚀 Fitur

- **Splash Screen** - Loading screen dengan auto-navigation
- **Authentication** - Login dengan validasi
- **Task Management** - Daftar tugas dengan status
- **Task Detail** - Detail tugas individual
- **Profile Management** - Profil user dengan logout
- **State Management** - Menggunakan Provider
- **Persistent Storage** - SharedPreferences untuk login

## 📁 Struktur Project

```
pulse_frontend/
├── lib/
│   ├── main.dart                    ← Entry point aplikasi
│   ├── models/
│   │   └── task.dart               ← Model data Task
│   ├── services/
│   │   └── auth_service.dart       ← Service autentikasi
│   ├── screens/
│   │   ├── splash_screen.dart      ← Splash screen
│   │   ├── login_screen.dart       ← Login screen
│   │   ├── home_screen.dart        ← Home screen (daftar tugas)
│   │   ├── task_detail_screen.dart ← Detail tugas
│   │   └── profile_screen.dart     ← Profile screen
│   └── config/
│       └── app_theme.dart          ← Konfigurasi tema
├── assets/
│   └── images/
│       └── logo.png                ← Logo aplikasi
├── pubspec.yaml                    ← Dependencies
└── README.md
```

## 🚀 Cara Menjalankan

**PENTING: Backend harus berjalan terlebih dahulu!**

### 1. Jalankan Backend
```bash
cd pulse_backend
npm install
npm run dev
# Backend berjalan di http://localhost:3000
```

### 2. Jalankan Frontend
```bash
cd pulse_frontend
flutter pub get
flutter run -d chrome
# Frontend berjalan dan terhubung ke backend
```

### 3. Testing
- Buka aplikasi di browser
- Coba login dengan akun yang ada atau daftar akun baru
- Pastikan tidak ada error koneksi ke backend

## 📱 Screens

### 1. Splash Screen
- Loading screen dengan logo Pulse
- Auto-navigation ke login/home berdasarkan status login
- Durasi 2 detik

### 2. Login Screen
- Form login dengan validasi
- Email dan password required
- Loading state saat proses login
- Error handling untuk login gagal
- Link ke register screen

### 2.5. Register Screen
- Form registrasi dengan validasi lengkap
- Nama, email, password, konfirmasi password
- Validasi format email dan panjang password
- Auto-login setelah registrasi berhasil

### 3. Home Screen
- Daftar tugas hari ini
- Status tugas (pending, in-progress, completed)
- Navigasi ke detail tugas
- Akses ke profile screen

### 4. Task Detail Screen
- Detail lengkap tugas
- Informasi due date
- Tombol "Tandai Selesai"

### 5. Profile Screen
- Informasi user (nama, email)
- Tombol logout
- Avatar placeholder

## 🔐 Authentication

### Login Credentials:
Gunakan salah satu akun yang tersedia di backend:

1. **Admin**
   - Email: `admin@example.com`
   - Password: `admin`

2. **User Demo**
   - Email: `user@example.com`
   - Password: `user`

Atau daftar akun baru melalui screen register (password minimal 3 karakter).

### Flow:
1. User login → AuthService hit API `/api/auth/login`
2. Backend return JWT token + user data (password verification menggunakan plain text untuk development)
3. Frontend simpan token & user data ke SharedPreferences
4. Splash screen cek status login dari storage
5. Auto-redirect ke home jika sudah login
6. Logout → hapus data dari SharedPreferences

### API Integration:
- **Base URL**: `http://localhost:3000/api`
- **Login**: `POST /auth/login`
- **Register**: `POST /auth/register`
- **Profile**: `GET /auth/profile` (dengan Bearer token)
- **Update Profile**: `PUT /auth/profile` (dengan Bearer token)

**Note:** Untuk development, password disimpan dalam plain text. Untuk production, gunakan bcrypt hashing.

## 🎨 UI/UX

- **Material 3 Design** - Menggunakan Material Design 3
- **Responsive Layout** - Adaptif untuk berbagai ukuran layar
- **Loading States** - Indikator loading untuk UX yang baik
- **Error Handling** - Snackbar untuk feedback error
- **Navigation** - Named routes untuk navigasi yang clean

## 📦 Dependencies

```yaml
dependencies:
  flutter:
    sdk: flutter
  provider: ^6.1.2          # State management
  shared_preferences: ^2.2.2 # Local storage
  cupertino_icons: ^1.0.8   # Icons
  http: ^1.1.0              # HTTP client untuk API calls

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^5.0.0     # Linting
```

## 🔄 State Management

Menggunakan **Provider** untuk state management:

- `AuthService` - Mengelola state autentikasi
- `ChangeNotifier` - Untuk reactive updates
- `Consumer/Provider.of` - Untuk akses state di widget

## 💾 Data Storage

- **SharedPreferences** - Menyimpan data login user
- **JSON Encoding** - Serialize/deserialize user data
- **Persistent Login** - User tetap login setelah restart app

## 🧪 Testing

```bash
# Run tests
flutter test

# Run with coverage
flutter test --coverage
```

## 🚀 Build & Deploy

### Web
```bash
flutter build web
```

### Windows
```bash
flutter build windows
```

### Android
```bash
flutter build apk --release
```

## 🔧 Development

### Hot Reload
- Press `r` untuk hot reload
- Press `R` untuk hot restart
- Press `q` untuk quit

### Debug
- Flutter DevTools tersedia saat running
- Console logs untuk debugging
- Error boundaries untuk error handling

## 📝 Notes

- **Assets**: Logo placeholder perlu diganti dengan file PNG asli
- **API Integration**: Saat ini menggunakan dummy data, siap untuk integrasi dengan backend
- **Responsive**: UI sudah responsive untuk web dan mobile
- **Performance**: Optimized untuk performa yang baik

## 🔗 Integration dengan Backend

Frontend ini siap untuk integrasi dengan `pulse_backend`:

1. Update `AuthService` untuk hit API backend
2. Tambah HTTP client (dio/http)
3. Update base URL sesuai backend
4. Handle JWT token untuk authenticated requests

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat issue di repository ini.