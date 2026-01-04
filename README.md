# ComplyNG MVP

Production-ready MVP for a Nigerian tax compliance app. Backend uses NestJS + PostgreSQL + JSON-based tax rules; frontend is a Flutter mobile-first experience that keeps all tax logic on the server.

## Repository structure
- `backend/` — NestJS API with auth, profile, finance, tax engine, reports, and rule configuration.
- `frontend/` — Flutter client with MVVM-style view models, service layer, and compliance dashboard.

## Running the backend (local)
1. Install dependencies: `cd backend && npm install`
2. Copy environment template: `cp .env.example .env` and update values.
3. Run the dev server: `npm run start:dev`
4. API base URL: `http://localhost:3000`

### Key endpoints
- `POST /auth/login` — phone + OTP (uses `OTP_BYPASS=true` for local dev).
- `POST /profile/tax` — upsert tax profile.
- `POST /income` — add income entry.
- `POST /expense` — add expense entry.
- `GET /tax/estimate` — compute estimated tax using JSON rules.
- `GET /reports/tax-summary` — return estimate + base64 PDF stub (paywall-ready).

## Running the Flutter app (local)
1. Ensure Flutter SDK is installed.
2. `cd frontend && flutter pub get`
3. Update `ApiService(baseUrl: ...)` in `lib/main.dart` if your backend URL differs.
4. Run on emulator/device: `flutter run`

### UX notes
- Dashboard highlights **Estimated tax**, **Compliance status**, and **Next deadline** in simple language.
- Login uses phone + OTP (123456 in dev). Tax computations remain server-driven.

## Tax rules
Rules live in `backend/rules/*.json` and are versioned (see `RULES_VERSION` env var). You can add new JSON files to ship updated bands, rates, or exemptions without code changes.

## Sample API flow (development)
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber":"+2348012345678","otp":"123456"}'

curl -X POST http://localhost:3000/profile/tax \
  -H "Content-Type: application/json" \
  -d '{"entityType":"individual","occupation":"Engineer","monthlyIncomeRange":"₦400k-₦600k","businessRegistered":false,"vatRegistered":false,"staffCount":0}'

curl -X POST http://localhost:3000/income \
  -H "Content-Type: application/json" \
  -d '{"amount":500000,"source":"Salary","occurredAt":"2024-12-01"}'

curl -X GET http://localhost:3000/tax/estimate
```
