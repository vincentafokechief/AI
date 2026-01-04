import 'package:flutter/material.dart';
import '../services/api_service.dart';

class DashboardViewModel extends ChangeNotifier {
  final ApiService apiService;
  final Session session;
  DashboardViewModel({required this.apiService, required this.session});

  bool loading = true;
  double estimateTotal = 0;
  String complianceStatus = 'pending';
  String nextDeadline = '';
  List<TaxBreakdownVm> breakdown = [];

  Future<void> load() async {
    loading = true;
    notifyListeners();
    final estimate = await apiService.getEstimate(session.token);
    estimateTotal = estimate.total;
    complianceStatus = estimate.complianceStatus;
    nextDeadline = estimate.nextDeadline;
    breakdown = estimate.breakdown
        .map(
          (b) => TaxBreakdownVm(
            taxCode: b['taxCode'] as String,
            amount: (b['amount'] as num).toDouble(),
            details: b['details'].toString(),
          ),
        )
        .toList();
    loading = false;
    notifyListeners();
  }
}

class TaxBreakdownVm {
  final String taxCode;
  final double amount;
  final String details;
  TaxBreakdownVm({required this.taxCode, required this.amount, required this.details});
}
