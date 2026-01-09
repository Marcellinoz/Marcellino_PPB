import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:http/http.dart' as http;

class AuthService with ChangeNotifier {
  static const String baseUrl = 'http://localhost:3000/api';
  
  Map<String, dynamic>? _user;
  String? _token;

  Map<String, dynamic>? get currentUser => _user;
  String? get token => _token;

  Future<void> loadFromStorage() async {
    final prefs = await SharedPreferences.getInstance();
    final userStr = prefs.getString('user');
    final tokenStr = prefs.getString('token');
    
    if (userStr != null && tokenStr != null) {
      _user = jsonDecode(userStr);
      _token = tokenStr;
      notifyListeners();
    }
  }

  Future<void> login(String email, String password) async {
    try {
      print('🔄 Attempting login to: $baseUrl/auth/login');
      print('📧 Email: $email');
      
      final response = await http.post(
        Uri.parse('$baseUrl/auth/login'),
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonEncode({
          'email': email,
          'password': password,
        }),
      );

      print('📡 Response status: ${response.statusCode}');
      print('📡 Response body: ${response.body}');

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        _user = data['user'];
        _token = data['token'];

        // Simpan ke SharedPreferences
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('user', jsonEncode(_user));
        await prefs.setString('token', _token!);

        print('✅ Login successful');
        notifyListeners();
      } else {
        final error = jsonDecode(response.body);
        throw Exception(error['error'] ?? 'Login gagal');
      }
    } catch (e) {
      print('❌ Login error: $e');
      if (e.toString().contains('SocketException') || 
          e.toString().contains('Connection') ||
          e.toString().contains('Failed to fetch') ||
          e.toString().contains('XMLHttpRequest')) {
        throw Exception('Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:3000');
      }
      throw Exception(e.toString().replaceAll('Exception: ', ''));
    }
  }

  Future<void> register(String name, String email, String password) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/auth/register'),
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonEncode({
          'name': name,
          'email': email,
          'password': password,
        }),
      );

      if (response.statusCode == 201) {
        final data = jsonDecode(response.body);
        _user = data['user'];
        _token = data['token'];

        // Simpan ke SharedPreferences
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('user', jsonEncode(_user));
        await prefs.setString('token', _token!);

        notifyListeners();
      } else {
        final error = jsonDecode(response.body);
        throw Exception(error['error'] ?? 'Registrasi gagal');
      }
    } catch (e) {
      if (e.toString().contains('SocketException') || e.toString().contains('Connection')) {
        throw Exception('Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:3000');
      }
      throw Exception(e.toString().replaceAll('Exception: ', ''));
    }
  }

  Future<Map<String, dynamic>> getProfile() async {
    if (_token == null) {
      throw Exception('Token tidak tersedia');
    }

    try {
      final response = await http.get(
        Uri.parse('$baseUrl/auth/profile'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $_token',
        },
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['user'];
      } else {
        final error = jsonDecode(response.body);
        throw Exception(error['error'] ?? 'Gagal mengambil profile');
      }
    } catch (e) {
      throw Exception(e.toString().replaceAll('Exception: ', ''));
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('user');
    await prefs.remove('token');
    _user = null;
    _token = null;
    notifyListeners();
  }
}