# Lokal Harvest - Farmer Management System

## Overview

This application manages farmer applications and displays approved farmers on the homepage.

## Workflow

### 1. Farmer Application
- Farmers apply through `/apply` page
- They fill out the form with:
  - Name
  - Profile image (uploaded to Supabase Storage)
- Application is saved to `Application` table with status: `pending`

### 2. Admin Review
- Admin logs in at `/admin/login`
- Admin views all applications in `/admin/dashboard`
- Admin can:
  - **Approve**: Moves farmer data to `Farmers` table and marks application as `approved`
  - **Reject**: Marks application as `rejected` (stays in Application table)

### 3. Homepage Display
The homepage displays:
- **Meet Our Farmers**: 3 most recent approved farmers from `Farmers` table
- **Top Sellers**: Placeholder section for top 3 farmers by sales (future feature)

## Database Structure

### Tables

#### Application
- `id` (UUID, primary key)
- `name` (TEXT)
- `image_url` (TEXT)
- `status` (TEXT: 'pending', 'approved', 'rejected')
- `created_at` (TIMESTAMP)

#### Farmers
- `id` (UUID, primary key)
- `name` (TEXT)
- `image_url` (TEXT)
- `created_at` (TIMESTAMP)
- `sales_total` (DECIMAL) - *Future: For tracking sales*

#### Products
- *Structure TBD*

## Setup Instructions

### 1. Database Setup
Run the SQL commands in `database-setup.sql` in your Supabase SQL Editor.

### 2. Create Admin User
1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add User"
3. Create an admin account:
   - Email: `admin@example.com`
   - Password: Choose a strong password
   - Enable "Auto Confirm User"

### 3. Environment Variables
Make sure `.env.local` is in the project root with:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Run the Application
```bash
npm run dev
```

## Usage

### For Farmers
1. Visit `/apply`
2. Fill out application form
3. Wait for admin approval

### For Admins
1. Visit `/admin/login`
2. Login with admin credentials
3. View pending applications in dashboard
4. Approve or reject applications

### For Visitors
1. Visit homepage `/`
2. See recently approved farmers
3. Browse products (coming soon)

## Future Features

### Top Sellers Section
To enable the "Top Sellers" section:
1. Add `sales_total` column to Farmers table
2. Implement order/sales tracking system
3. Update homepage query to fetch top 3 by sales
4. Uncomment the sales query in `src/app/page.js`

### Additional Farmer Fields
You can extend the application form to include:
- Farm name
- Bio/Description
- Location
- Products offered
- Contact information

Update both:
- `src/app/apply/page.js` (form and submission)
- `src/app/admin/dashboard/page.js` (approval process)
- Farmers table schema

## File Structure

```
src/
├── app/
│   ├── page.js                    # Homepage (fetches data)
│   ├── apply/
│   │   └── page.js               # Farmer application form
│   ├── admin/
│   │   ├── login/
│   │   │   └── page.js          # Admin login
│   │   └── dashboard/
│   │       └── page.js          # Admin dashboard (approve/reject)
│   └── screens/
│       └── Homepage.js           # Homepage component
lib/
└── supabaseClient.js             # Supabase client config
```

## Troubleshooting

### "Row-level security policy" errors
- Run the RLS policies from `database-setup.sql`
- Make sure policies are enabled for both tables

### Images not displaying
- Check that `supplier_images` bucket exists in Supabase Storage
- Verify storage policies allow public reads

### Admin can't login
- Verify admin user exists in Supabase Auth
- Check that email/password are correct
- Make sure "Auto Confirm User" was enabled when creating the user

## Support

For issues or questions, check the console logs in your browser (F12) and the terminal running the dev server.
