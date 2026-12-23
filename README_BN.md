# RIFU STORE — Starter Project

এটি RIFU STORE-এর **চালু করা যায় এমন Full-Stack Starter**। এতে Next.js frontend, NestJS backend, PostgreSQL, Redis এবং Docker setup আছে। এটি এখনো সম্পূর্ণ ব্যবসায়িক প্ল্যাটফর্ম নয়: Wallet, reseller RBAC, TOTP, license delivery/refund, partner API, admin/reseller/user dashboards ইত্যাদি পরবর্তী ধাপে বাস্তবভাবে implement ও test করতে হবে।

## ১) আগে যা ইনস্টল করবেন
- Node.js 20 বা তার পরের LTS
- npm
- Docker Desktop (Windows/Mac) অথবা Docker Engine + Docker Compose (Linux)
- VS Code (ঐচ্ছিক, কিন্তু সুবিধাজনক)

## ২) ZIP Extract করুন
ZIP ফাইল Extract করে `rifu-store-starter` ফোল্ডার খুলুন।

## ৩) Environment ফাইল বানান
প্রজেক্টের মূল ফোল্ডারে `.env.example` কপি করে `.env` নামে রাখুন।
Production-এ অবশ্যই নতুন শক্তিশালী password/secret ব্যবহার করবেন।

## ৪) Database ও Redis চালু করুন
টার্মিনালে মূল ফোল্ডারে গিয়ে চালান:

```bash
docker compose up -d postgres redis
```

চালু আছে কি না:
```bash
docker compose ps
```

## ৫) Backend চালু করুন
নতুন Terminal:

```bash
cd backend
npm install
npm run start:dev
```

Backend: http://localhost:4000
Health check: http://localhost:4000/health

## ৬) Frontend চালু করুন
আরেকটি Terminal:

```bash
cd frontend
npm install
npm run dev
```

Website: http://localhost:3000

## ৭) সব সার্ভিস Docker দিয়ে চালানো
Root folder-এ:

```bash
docker compose up --build
```

Frontend: http://localhost:3000  
Backend: http://localhost:4000/health  
PostgreSQL: localhost:5432  
Redis: localhost:6379

## ৮) কোন ফোল্ডারে কী আছে
- `frontend/` — Website UI (Next.js)
- `backend/` — API server (NestJS)
- `database/` — পরবর্তী SQL migration রাখার জায়গা
- `docker-compose.yml` — PostgreSQL ও Redis সহ সার্ভিস
- `.env.example` — Environment variable নমুনা

## ৯) এরপর কোন ক্রমে কোড সম্পূর্ণ করবেন
1. Database schema ও migrations (users, sessions, wallets, ledger, resellers, permissions)
2. Authentication: password hashing, session cookie, CSRF, login throttling
3. TOTP enrollment, challenge, recovery codes
4. Owner/Admin/Reseller/User authorization ও branch isolation
5. Wallet ledger, atomic transfer, idempotency এবং concurrency tests
6. Product ও license inventory; encrypted key storage
7. Purchase + delivery এক DB transaction-এ
8. Refund + permanent key revocation + commission reversal
9. Partner API (HMAC, nonce, replay protection, scopes)
10. Admin/Reseller/User UI, reports, notifications
11. Security tests, backup/restore tests, deployment

## গুরুত্বপূর্ণ নিরাপত্তা নোট
- `.env` GitHub-এ আপলোড করবেন না।
- Production database-এ demo password ব্যবহার করবেন না।
- Wallet balance সরাসরি frontend থেকে পরিবর্তন করা যাবে না।
- License key plaintext অবস্থায় database-এ রাখবেন না।
- Refund-এর পর REVOKED key কখনো AVAILABLE করা যাবে না।
- Production launch-এর আগে independent security review এবং concurrency/integration tests করাতে হবে।
