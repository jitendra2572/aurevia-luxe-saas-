# Aurevia Luxe Admin Dashboard Setup Guide

This guide outlines the steps to get your premium Admin Dashboard up and running.

## 1. Prerequisites
- **MySQL (XAMPP/WAMP)**: Ensure MySQL is running on port 3306.
- **Node.js**: Version 18 or higher.
- **Frontend Website**: The main website should be running on `http://localhost:3000`.

## 2. Database Configuration
1. Open your MySQL client (e.g., phpMyAdmin).
2. Execute the updated `schema.sql` found in the frontend directory: `[frontend]/schema.sql`.
3. This will create the `aurevia_luxe` database and all required tables (Products, Orders, Users, Logs, etc.).

## 3. Environment Variables
The `.env.local` file has been created in the dashboard folder with the following structure:
```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=
DB_NAME=aurevia_luxe
JWT_SECRET=aurevia_luxe_dashboard_secret_456
NEXTAUTH_SECRET=aurevia_luxe_dashboard_secret_456
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset_name
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
```
> [!IMPORTANT]
> Update the `DB_PASS` if your MySQL root user has a password.

## 4. Authentication Details
The admin system uses JWT-based authentication via HTTP-only cookies.
- **To login**: Access `http://localhost:3001/login`.
- **Admin User**: You need to create an admin user in the `users` table with `role = 'admin'`.
- **Password Utility**: Use the `lib/auth.js` helper in a script or temp route to hash your initial password.

## 5. Directory Structure Overview
- `/app/admin`: Main dashboard interface.
- `/app/api`: Backend REST API routes.
- `/components/admin`: Reusable premium UI components.
- `/lib`: Database connection and authentication logic.
- `/middleware.js`: Security layer protecting all admin routes.

## 6. How to Run
1. Open a terminal in the dashboard folder.
2. Run `npm install` (already performed by the assistant).
3. Run `npm run dev`.
4. Access the dashboard at `http://localhost:3001`.

## 7. Syncing with Frontend
All data added via this dashboard (Products, Categories, Coupons) will instantly reflect on your frontend website because both systems share the same MySQL database `aurevia_luxe`.
