# 🎪 **Eventify - Modern Event Management System**

![Eventify Banner](https://img.shields.io/badge/Eventify-Event%20Management-8b5cf6?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Nuxt.js](https://img.shields.io/badge/Nuxt.js-v3-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

Aplikasi manajemen event fullstack sederhana dengan role-based authentication. Dibangun menggunakan **Node.js + Express** untuk backend dan **Nuxt 3 + Tailwind CSS** untuk frontend. Cocok untuk portofolio mahasiswa atau developer pemula.

---

## ✨ **Fitur Utama**

### 👤 **User Features**
- 🔐 **Autentikasi User** - Register, Login, Logout dengan JWT
- 📅 **Browse Events** - Lihat semua event yang tersedia
- 🔍 **Event Details** - Lihat detail lengkap event
- 📝 **Event Registration** - Daftar ke event yang diminati
- ❌ **Cancel Registration** - Batalkan pendaftaran event
- 📊 **User Dashboard** - Dashboard pribadi user

### 👑 **Admin Features**
- ⚡ **Admin Dashboard** - Statistik lengkap (events, participants, users)
- ➕ **Create Events** - Tambah event baru dengan form yang lengkap
- ✏️ **Edit Events** - Edit detail event yang sudah ada
- 🗑️ **Delete Events** - Hapus event
- 👥 **Manage Participants** - Lihat daftar peserta event
- 🔐 **Role-Based Access** - Hanya admin yang bisa akses fitur admin

---

## 🛠️ **Tech Stack**

### **Backend**
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **JWT** - JSON Web Token authentication
- **bcrypt.js** - Password hashing & security
- **CORS** - Cross-Origin Resource Sharing

### **Frontend**
- **Nuxt 3** - Vue.js meta-framework
- **Tailwind CSS** - Utility-first CSS framework
- **Composition API** - Vue 3 modern syntax
- **Pinia** - State management
- **Axios** - HTTP client for API calls

---

## 📁 **Struktur Project**

```
EVENTIFY/
├── backend/                    # Backend API Server
│   ├── config/                # Database configuration
│   │   └── database.js
│   ├── controllers/           # Business logic
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   └── registrationController.js
│   ├── middleware/            # Authentication middleware
│   │   ├── auth.js
│   │   └── admin.js
│   ├── routes/                # API routes
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   └── index.js
│   ├── utils/                 # Helper functions
│   │   └── jwt.js
│   ├── .env                   # Environment variables
│   ├── .env.example           # Environment template
│   ├── database.sql           # Database schema & seed data
│   ├── package.json           # Backend dependencies
│   └── server.js              # Server entry point
│
└── frontend/                  # Frontend Application
    ├── assets/                # Static assets & CSS
    │   └── css/
    │       └── main.css
    ├── components/            # Reusable Vue components
    │   ├── Navbar.vue
    │   ├── EventCard.vue
    │   ├── LoadingSpinner.vue
    │   ├── Toast.vue
    │   ├── AdminNavbar.vue
    │   └── AdminSidebar.vue
    ├── composables/           # Composition functions
    │   ├── useAuth.js
    │   └── useApi.js
    ├── layouts/               # Application layouts
    │   ├── default.vue
    │   └── admin.vue
    ├── middleware/            # Route guards
    │   └── auth.js
    ├── pages/                 # Application pages
    │   ├── index.vue          # Landing page
    │   ├── login.vue          # Login page
    │   ├── register.vue       # Register page
    │   ├── events/
    │   │   ├── index.vue      # All events
    │   │   └── [id].vue       # Event details
    │   ├── dashboard/
    │   │   └── index.vue      # User dashboard
    │   └── admin/             # Admin section
    │       ├── index.vue      # Admin dashboard
    │       ├── events/
    │       │   ├── index.vue  # Manage events
    │       │   └── edit-[id].vue
    │       └── create.vue     # Create event
    ├── plugins/               # Nuxt plugins
    │   └── pinia.js           # Pinia store plugin
    ├── stores/                # Pinia stores
    │   └── auth.js            # Authentication store
    ├── app.vue                # Root component
    ├── nuxt.config.ts         # Nuxt configuration
    ├── package.json           # Frontend dependencies
    ├── tailwind.config.js     # Tailwind configuration
    └── tsconfig.json          # TypeScript configuration
```

---

## 🚀 **Quick Start**

### **Prerequisites**

Pastikan sudah terinstall:
- Node.js (v18 atau lebih baru)
- MySQL (atau XAMPP/MAMP)
- npm atau yarn
- Git

### **1️⃣ Clone dan Setup Project**

```bash
# Clone repository (gunakan template kosong)
mkdir eventify
cd eventify

# Buat folder backend dan frontend
mkdir backend frontend
```

### **2️⃣ Setup Backend**

```bash
# Masuk ke folder backend
cd backend

# Inisialisasi npm project
npm init -y

# Install dependencies
npm install express mysql2 bcrypt jsonwebtoken cors dotenv

# Copy file konfigurasi dari README
# Buat file-file sesuai struktur di atas

# Setup database MySQL
# Buka file database.sql dan jalankan di MySQL

# Konfigurasi environment
cp .env.example .env
# Edit .env sesuai konfigurasi lokal Anda

# Jalankan server
npm start
# Server berjalan di http://localhost:5000
```

### **3️⃣ Setup Frontend**

**Buka terminal baru**, jangan tutup terminal backend!

```bash
# Masuk ke folder frontend
cd frontend

# Buat Nuxt project
npx nuxi@latest init .

# Install dependencies
npm install
npm install @nuxtjs/tailwindcss pinia @pinia/nuxt

# Copy file konfigurasi dari README
# Buat file-file sesuai struktur di atas

# Jalankan development server
npm run dev
# Aplikasi berjalan di http://localhost:3000
```

---

## 🗄️ **Database Setup**

### **Cara 1: MySQL Command Line (Recommended)**

```bash
# Login ke MySQL
mysql -u root -p

# Jalankan SQL script
mysql> source /path/to/backend/database.sql
```

### **Cara 2: phpMyAdmin (GUI)**

1. Buka `http://localhost/phpmyadmin`
2. Buat database baru: `eventify_db`
3. Pilih database yang baru dibuat
4. Klik tab **SQL**
5. Copy-paste seluruh isi file `database.sql`
6. Klik **Go**

### **Schema Database**

```sql
-- Database: eventify_db
-- Tables: users, events, registrations
-- Sample data sudah termasuk: admin user + contoh events
```

---

## 🔧 **Environment Variables**

### **Backend (.env)**

```env
PORT=5000
JWT_SECRET=eventify_secret_key_jwt_2024
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=eventify_db
ADMIN_EMAIL=admin@eventify.com
ADMIN_PASSWORD=admin123
```

### **Frontend (.env)**

```env
# Di nuxt.config.ts sudah ada default
# runtimeConfig.public.apiBase
# Atau tambahkan di .env jika perlu
NUXT_PUBLIC_API_BASE=http://localhost:5000/api
```

---

## 📚 **API Documentation**

### **Authentication**

#### **Register User**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### **Login User**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "user": {
      "id": 2,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### **Events**

#### **Get All Events (Public)**
```http
GET /api/events
```

#### **Get Event by ID (Public)**
```http
GET /api/events/:id
```

#### **Create Event (Admin Only)**
```http
POST /api/events
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Tech Conference 2024",
  "description": "Konferensi teknologi terbesar tahun ini",
  "date": "2024-06-15",
  "time": "09:00:00",
  "location": "Jakarta Convention Center",
  "max_participants": 200,
  "image_url": "https://example.com/image.jpg"
}
```

#### **Update Event (Admin Only)**
```http
PUT /api/events/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Event Title",
  "description": "Updated description...",
  "date": "2024-07-01",
  "time": "14:00:00",
  "location": "New Location",
  "max_participants": 150
}
```

#### **Delete Event (Admin Only)**
```http
DELETE /api/events/:id
Authorization: Bearer {token}
```

### **Registrations**

#### **Register to Event (Authenticated User)**
```http
POST /api/events/:id/register
Authorization: Bearer {token}
```

#### **Cancel Registration (Authenticated User)**
```http
DELETE /api/events/:id/register
Authorization: Bearer {token}
```

#### **Get Event Participants (Admin Only)**
```http
GET /api/events/:id/participants
Authorization: Bearer {token}
```

#### **Get User's Events (Authenticated User)**
```http
GET /api/events/my-events
Authorization: Bearer {token}
```

---

## 🧪 **Testing Aplikasi**

### **Test Backend API**

```bash
# Test API status
curl http://localhost:5000/

# Test get all events
curl http://localhost:5000/api/events

# Test register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@eventify.com","password":"admin123"}'
```

### **Test Frontend Flow**

1. **Landing Page** (`http://localhost:3000`)
   - Cek UI responsive
   - Test navigation links

2. **Register** (`/register`)
   - Buat akun user baru
   - Verifikasi redirect ke dashboard

3. **Login** (`/login`)
   - Login dengan user yang dibuat
   - Login dengan admin credentials

4. **Browse Events** (`/events`)
   - Lihat semua event
   - Klik event untuk lihat detail

5. **Event Registration**
   - Daftar ke event
   - Batalkan pendaftaran

6. **User Dashboard** (`/dashboard`)
   - Lihat events yang didaftar
   - Test cancel registration

7. **Admin Section** (`/admin`)
   - Login sebagai admin
   - Buat event baru
   - Edit existing event
   - Delete event
   - Lihat participants

---

## 🐛 **Troubleshooting**

### **Problem 1: Database Connection Failed**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution:**
- Pastikan MySQL service running
- Cek credentials di `.env`
- Test koneksi: `mysql -u root -p`

### **Problem 2: Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Cek process yang menggunakan port
netstat -ano | findstr :5000

# Kill process
taskkill /PID [PID] /F

# Atau ganti port di .env
PORT=5001
```

### **Problem 3: CORS Error di Browser**
```
Access to fetch at 'http://localhost:5000/api/events' from origin 'http://localhost:3000' has been blocked by CORS policy
```
**Solution:**
- Pastikan CORS sudah di-enable di `server.js`:
```javascript
app.use(cors());
```

### **Problem 4: JWT Token Invalid/Expired**
```
Error: Token tidak valid
```
**Solution:**
- Logout dan login ulang
- Clear browser localStorage
- Check JWT secret di `.env`

### **Problem 5: Frontend Error "Cannot find module"**
```
Error: Cannot find module '@heroicons/vue'
```
**Solution:**
```bash
# Install missing dependencies
npm install @heroicons/vue

# Atau hapus import heroicons dan gunakan SVG inline
```

---

## 📦 **Build untuk Production**

### **Backend Production**
```bash
cd backend
npm install --production

# Gunakan PM2 untuk process management
npm install -g pm2
pm2 start server.js --name eventify-backend
pm2 save
pm2 startup
```

### **Frontend Production**
```bash
cd frontend
npm run build

# Preview production build
npm run preview

# Deploy ke static hosting
npm run generate
```

---

## 🚀 **Deployment Options**

### **Backend Hosting**
- **Railway** (Recommended) - `railway.app`
- **Render** - `render.com`
- **Heroku** - `heroku.com`
- **DigitalOcean App Platform** - `digitalocean.com`

### **Frontend Hosting**
- **Vercel** (Best for Nuxt) - `vercel.com`
- **Netlify** - `netlify.com`
- **Cloudflare Pages** - `pages.cloudflare.com`
- **GitHub Pages** (Static only)

### **Database Hosting**
- **PlanetScale** (MySQL Serverless) - `planetscale.com`
- **Supabase** (PostgreSQL) - `supabase.com`
- **AWS RDS** - `aws.amazon.com/rds`
- **DigitalOcean Managed Database**

### **Example: Deploy to Vercel + Railway**

1. **Deploy Backend to Railway**
   ```bash
   # Push ke GitHub
   git push origin main
   
   # Connect Railway ke repo
   # Configure environment variables
   # Deploy
   ```

2. **Deploy Frontend to Vercel**
   ```bash
   # Update API_BASE di frontend
   # Push ke GitHub
   # Import ke Vercel
   # Configure environment variables
   # Deploy
   ```

---


## 📄 **License**

Project ini menggunakan **MIT License**. Lihat file [LICENSE](LICENSE) untuk detail.

**Hak Anda:**
- ✅ Gunakan secara komersial
- ✅ Modifikasi/distribusi
- ✅ Gunakan secara pribadi
- ✅ Gunakan secara gratis

**Kewajiban:**
- ❌ Tidak ada warranty
- ❌ Tulis atribusi jika diperlukan

---


[⬆ Back to Top](#-eventify---modern-event-management-system)

**Made with ❤️ using Node.js, Express, Nuxt 3 & MySQL**

</div>