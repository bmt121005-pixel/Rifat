# Railway Deploy নির্দেশনা (বাংলা)

এই ZIP-এ Frontend (Next.js) ও Backend (NestJS) আলাদা সার্ভিস। Railway-তে দুটি Service তৈরি করুন এবং একই GitHub repository যুক্ত করুন।

## Frontend Service
- Settings → Source → Root Directory: `/frontend`
- Build Command: `npm run build`
- Start Command: `npm run start`
- Variable: `NEXT_PUBLIC_API_URL=https://আপনার-backend-domain`

Frontend build প্রথমে `tsc --noEmit -p tsconfig.json` চালিয়ে project tsconfig ব্যবহার করে, তারপর `next build` চালায়।

## Backend Service
- Settings → Source → Root Directory: `/backend`
- Build Command: `npm run build`
- Start Command: `npm run start`
- Variable: `FRONTEND_ORIGIN=https://আপনার-frontend-domain`
- Railway-এর `PORT` variable স্বয়ংক্রিয়ভাবে ব্যবহার হবে।

Deploy করার পর Backend URL-এর `/api/health` খুলে JSON response দেখুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- Frontend ও Backend-এর public URL আলাদা হবে; production-এ localhost ব্যবহার করবেন না। `NEXT_PUBLIC_API_URL` বদলালে নতুন deployment দিন।
- Backend-এ বর্তমানে শুধু health endpoint আছে। PostgreSQL/Redis environment placeholders থাকলেও business database integration এখনো implement করা হয়নি।
- এটি build/deployment-ready starter; Wallet, payment, license delivery/refund, authentication এবং reseller/admin panel এখনো সম্পূর্ণ implement করা হয়নি।
- Production secret/password ZIP বা public repository-তে রাখবেন না।
