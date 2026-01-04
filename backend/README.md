# ComplyNG Backend

NestJS REST API that powers ComplyNG. Tax logic is server-side and configured via JSON rules.

## Modules
- **Auth** — phone + OTP login, issues JWT.
- **Profile** — captures tax profile and determines applicable taxes.
- **Finance** — income and expense tracking with monthly summaries.
- **Tax** — rule-based engine loading JSON rule files (see `rules/`).
- **Reports** — tax summary plus PDF-ready base64 stub (paywall friendly).
- **Notifications** — stub to log/schedule deadline reminders.

## Running locally
```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

Env knobs include `DATABASE_URL`, `JWT_SECRET`, `RULES_VERSION`, and `OTP_BYPASS=true` for dev.

## API contracts (sample payloads)

### POST /auth/login
```json
{ "phoneNumber": "+2348012345678", "otp": "123456" }
```
Returns `{ "accessToken": "...", "userId": "..." }`

### POST /profile/tax
```json
{
  "entityType": "individual",
  "occupation": "Engineer",
  "monthlyIncomeRange": "₦400k-₦600k",
  "businessRegistered": false,
  "vatRegistered": false,
  "staffCount": 3
}
```

### POST /income
```json
{ "amount": 500000, "source": "Salary", "occurredAt": "2024-12-01" }
```

### POST /expense
```json
{ "amount": 120000, "category": "Office rent", "occurredAt": "2024-12-02" }
```

### GET /tax/estimate
Returns:
```json
{
  "total": 97500,
  "breakdown": [
    { "taxCode": "personal_income_tax", "amount": 75000, "details": { "taxableIncome": 500000, "bands": [] } },
    { "taxCode": "vat", "amount": 37500, "details": { "rate": 0.075 } }
  ],
  "complianceStatus": "action_needed",
  "nextDeadline": "2025-01-30"
}
```

### GET /reports/tax-summary
Returns estimate + a `pdf` field (base64 string). Connect paywall/subscriptions by gating this endpoint.
