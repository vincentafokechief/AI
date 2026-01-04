import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../viewmodels/dashboard_viewmodel.dart';

class DashboardScreen extends StatefulWidget {
  final ApiService apiService;
  final Session session;
  const DashboardScreen({super.key, required this.apiService, required this.session});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  late DashboardViewModel vm;

  @override
  void initState() {
    super.initState();
    vm = DashboardViewModel(apiService: widget.apiService, session: widget.session)..load();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Compliance Dashboard')),
      body: AnimatedBuilder(
        animation: vm,
        builder: (context, _) {
          if (vm.loading) {
            return const Center(child: CircularProgressIndicator());
          }
          return RefreshIndicator(
            onRefresh: vm.load,
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                _SummaryCard(
                  title: 'Estimated tax',
                  value: '₦${vm.estimateTotal.toStringAsFixed(2)}',
                ),
                _SummaryCard(title: 'Compliance status', value: vm.complianceStatus),
                _SummaryCard(title: 'Next deadline', value: vm.nextDeadline),
                const SizedBox(height: 16),
                Text('Breakdown', style: Theme.of(context).textTheme.titleMedium),
                const SizedBox(height: 8),
                ...vm.breakdown.map(
                  (item) => ListTile(
                    title: Text(item.taxCode),
                    subtitle: Text(item.details),
                    trailing: Text('₦${item.amount.toStringAsFixed(2)}'),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}

class _SummaryCard extends StatelessWidget {
  final String title;
  final String value;
  const _SummaryCard({required this.title, required this.value});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 14, color: Colors.grey)),
            const SizedBox(height: 8),
            Text(value, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}
