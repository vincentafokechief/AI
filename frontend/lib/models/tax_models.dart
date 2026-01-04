class TaxEstimate {
  final double total;
  final String complianceStatus;
  final String nextDeadline;
  final List<Map<String, dynamic>> breakdown;

  TaxEstimate({
    required this.total,
    required this.complianceStatus,
    required this.nextDeadline,
    required this.breakdown,
  });

  factory TaxEstimate.fromJson(Map<String, dynamic> json) {
    return TaxEstimate(
      total: (json['total'] as num).toDouble(),
      complianceStatus: json['complianceStatus'],
      nextDeadline: json['nextDeadline'],
      breakdown: List<Map<String, dynamic>>.from(json['breakdown']),
    );
  }
}
