import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/tax_models.dart';

class Session {
  final String userId;
  final String token;
  Session({required this.userId, required this.token});
}

class ApiService {
  final String baseUrl;
  ApiService({required this.baseUrl});

  Future<Session> login(String phoneNumber, String otp) async {
    final resp = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'phoneNumber': phoneNumber, 'otp': otp}),
    );
    if (resp.statusCode != 201 && resp.statusCode != 200) {
      throw Exception('Login failed: ${resp.body}');
    }
    final data = jsonDecode(resp.body);
    return Session(userId: data['userId'], token: data['accessToken']);
  }

  Future<TaxEstimate> getEstimate(String token) async {
    final resp = await http.get(
      Uri.parse('$baseUrl/tax/estimate'),
      headers: {'Authorization': 'Bearer $token'},
    );
    if (resp.statusCode != 200) {
      throw Exception('Failed to load estimate');
    }
    return TaxEstimate.fromJson(jsonDecode(resp.body));
  }
}
