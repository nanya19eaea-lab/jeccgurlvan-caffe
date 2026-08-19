# JECCGURLVAN CAFFE — Vercel Ready

Upload/import folder ini langsung ke Vercel.

- `/` = website pelanggan
- `/admin.html` = dashboard admin
- `/api/orders` = endpoint order

## Penting
Vercel serverless tidak menyediakan database permanen. `api/orders.js` memakai memory sementara sehingga cocok untuk demo/testing, tetapi order bisa hilang ketika function cold-start/redeploy.

Untuk **pesanan permanen**, sambungkan API ke database Vercel Postgres/Neon/Supabase dan ganti array `orders`.

ZIP ini sengaja dibuat tanpa build step dan tanpa `node_modules`, sehingga bisa langsung di-import ke Vercel.
