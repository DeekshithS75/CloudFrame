# 🚀 CloudFrame

> AI-Powered Creator Cloud Platform for Media Management, Optimization, and Social Content Preparation

CloudFrame is a modern SaaS platform built to help creators manage, organize, optimize, and transform their media assets in the cloud. The platform provides image and video management, social-media-ready image transformations, cloud storage integration, and creator-focused workflows through an intuitive dashboard.

---

## ✨ Features

### 🔐 Authentication & Security

* Secure authentication using Clerk
* Email & Password login
* Google OAuth login
* Protected routes and middleware
* User-specific media access

### 📸 Media Library

* Upload images to Cloudinary
* View uploaded media in a responsive gallery
* Download uploaded assets
* Delete media assets
* Media management dashboard

### 🎨 Image Editor

* Social media presets:

  * YouTube Thumbnail
  * Instagram Post
  * Twitter/X Post
* Live image transformations
* Cloudinary-powered optimization
* Download transformed images
* Smart crop support (face-aware cropping planned)

### 🎥 Video Studio

* Upload videos
* Video preview player
* Download videos
* Delete videos
* Cloud-based video management

### 📊 Dashboard

* Personalized welcome dashboard
* Upload statistics
* Media overview
* Quick access navigation
* Creator-focused workspace

### 📱 Responsive Design

* Mobile-friendly layouts
* Responsive sidebar navigation
* Optimized user experience across devices

---

## 🏗️ Tech Stack

### Frontend

* Next.js 16
* React
* Tailwind CSS
* DaisyUI
* Magic UI
* ShadCN UI

### Backend

* Next.js Server Actions
* API Routes

### Authentication

* Clerk

### Database

* PostgreSQL
* NeonDB
* Prisma ORM

### Media Management

* Cloudinary
* Next Cloudinary

---

## 📂 Project Structure

```bash
src/
│
├── app/
│   ├── dashboard/
│   ├── media/
│   ├── videos/
│   ├── editor/
│   ├── sign-in/
│   ├── sign-up/
│   └── api/
│
├── components/
├── lib/
├── hooks/
├── utils/
└── constants/
```

---

## 🚦 Getting Started

### Clone Repository

```bash
git clone https://github.com/yourusername/cloudframe.git
cd cloudframe
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create:

```bash
.env.local
```

Add:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard

DATABASE_URL=

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Run Development Server

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 🔄 Application Workflow

### Image Upload Flow

```text
User
 ↓
Cloudinary Upload Widget
 ↓
Cloudinary Storage
 ↓
API Route
 ↓
Prisma
 ↓
NeonDB
```

### Video Upload Flow

```text
User
 ↓
Cloudinary Video Upload
 ↓
API Route
 ↓
Prisma
 ↓
NeonDB
```

### Authentication Flow

```text
User
 ↓
Clerk Authentication
 ↓
Protected Route Access
 ↓
Dashboard
```

---

## 🎯 Future Enhancements

### AI Features

* AI Caption Generator
* AI Hashtag Generator
* AI Thumbnail Generator
* Smart Face-Aware Cropping
* AI Background Removal
* AI Image Enhancement
* AI Video Thumbnail Selection

### Media Features

* Bulk Upload
* Folder Organization
* Tags & Categories
* Search & Filtering
* Storage Analytics
* Activity History

### Video Features

* Video Compression
* Video Trimming
* Social Media Export Presets
* AI Highlights Generation

---

## 👨‍💻 Author

Deekshith Shetty

Computer Science Engineering Student
St Joseph Engineering College, Mangalore

---

## 📄 License

This project is developed for learning, portfolio, and educational purposes.
