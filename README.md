# AidLink - NGO Donation & Crowdfunding Platform

AidLink is a full-stack web application that connects verified NGOs with donors in Nepal. NGOs register with official documents, get admin approval, create fundraising campaigns, and donors can browse, donate via Khalti, and view impact stories showing how their money was used.

## Tech Stack

- **Frontend**: Next.js 16 (React 19), TailwindCSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Payment**: Khalti Sandbox API
- **Authentication**: JWT with role-based access (Donor/NGO/Admin)
- **Email**: Google Apps Script for verification emails
- **Deployment**: Vercel (frontend) + Render (backend)

## Project Structure

```
aidlink/
├── api/                          # Backend (Node.js + Express)
│   ├── server.js                 # Main server entry point
│   ├── .env                      # Backend environment variables
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js       # MongoDB connection
│   │   ├── models/               # Mongoose schemas
│   │   │   ├── User.js           # User model (Donor/NGO/Admin)
│   │   │   ├── Campaign.js       # Campaign model
│   │   │   ├── Donation.js       # Donation records
│   │   │   ├── ImpactPost.js     # Impact stories
│   │   │   └── Notification.js   # In-app notifications
│   │   ├── controllers/          # Request handlers
│   │   │   ├── authController.js
│   │   │   ├── campaignController.js
│   │   │   └── impactController.js
│   │   ├── services/             # Business logic
│   │   │   ├── authService.js
│   │   │   ├── campaignService.js
│   │   │   ├── impactService.js
│   │   │   ├── khaltiService.js
│   │   │   ├── notificationService.js
│   │   │   └── emailVerificationService.js
│   │   ├── routes/               # API endpoints
│   │   │   ├── auth.js
│   │   │   ├── campaigns.js
│   │   │   ├── donations.js
│   │   │   ├── impact.js
│   │   │   ├── payments.js
│   │   │   ├── notifications.js
│   │   │   └── admin.js
│   │   ├── middleware/
│   │   │   ├── auth.js           # JWT verification
│   │   │   └── upload.js         # Multer file upload
│   │   ├── utils/
│   │   │   ├── tokenUtil.js
│   │   │   ├── fileUtil.js
│   │   │   └── verificationStore.js
│   │   └── uploads/              # File storage (images)
│   └── package.json
│
└── web/                          # Frontend (Next.js)
    ├── .env.local                # Frontend environment variables
    ├── src/
    │   ├── app/                  # Next.js App Router pages
    │   │   ├── page.js           # Landing page (public)
    │   │   ├── layout.js         # Root layout
    │   │   ├── auth/
    │   │   │   ├── login/        # Login page
    │   │   │   ├── signup/       # Signup (Donor/NGO)
    │   │   │   └── verify/       # Email verification
    │   │   ├── donor/            # Donor dashboard & pages
    │   │   │   ├── dashboard/
    │   │   │   ├── explore/      # Browse campaigns
    │   │   │   ├── campaigns/[id]/ # Campaign details + payment
    │   │   │   ├── stories/      # View impact posts
    │   │   │   └── profile/
    │   │   ├── ngo/              # NGO dashboard & pages
    │   │   │   ├── dashboard/
    │   │   │   ├── campaigns/    # Manage campaigns
    │   │   │   ├── impact/       # Post impact stories
    │   │   │   └── profile/
    │   │   └── admin/            # Admin dashboard & pages
    │   │       ├── dashboard/
    │   │       ├── verify/       # Verify NGOs
    │   │       ├── campaigns/    # Moderate campaigns
    │   │       ├── users/        # Manage users
    │   │       ├── impact/       # Moderate impact posts
    │   │       └── analytics/    # Platform analytics
    │   ├── components/           # Reusable UI components
    │   │   ├── DonorNavbar.js
    │   │   ├── NGONavbar.js
    │   │   ├── AdminNavbar.js
    │   │   ├── AidAssist.js      # Chatbot component
    │   │   └── Notifications.js
    │   ├── lib/
    │   │   └── api.js            # API client functions
    │   └── hooks/
    │       └── useAuth.js        # Authentication hook
    └── package.json
```

## Key Features

### 1. Authentication & User Management
- **Signup**: Donors register with name/email/password. NGOs register with organization details + PAN card photo
- **Email Verification**: 6-digit code sent via Google Apps Script
- **Login**: JWT-based authentication with role-based routing
- **Password Management**: Change password, update profile picture

### 2. NGO Verification (Admin)
- Admin reviews pending NGO applications
- Approve: NGO can create campaigns, receives approval email
- Reject: NGO account deleted with cascade (campaigns, donations, impact posts), receives rejection email

### 3. Campaign Management
- **NGO**: Create campaigns (title, description, category, location, goal, urgency, image)
- **Public**: Browse/filter campaigns by category, urgency, search
- **Donors**: View campaign details, donate via Khalti
- **Auto-completion**: Campaign status changes to "Completed" when goal reached

### 4. Donation & Payment
- **Khalti Integration**: Initiate payment → redirect to Khalti → verify payment
- **Donation Records**: Stored with donor info, campaign, amount, payment ID
- **Campaign Updates**: Raised amount and donor count updated automatically
- **Notifications**: NGO receives notification when donation received

### 5. Impact Stories
- **NGO**: Post impact stories with photos (up to 5) and captions
- **Donors**: View all impact posts, like, comment, reply
- **Engagement**: NGOs can reply to donor comments
- **Moderation**: Admin can delete inappropriate posts

### 6. Notifications
- **Types**: Donation received, impact post liked, comment added
- **Real-time**: Unread count displayed in navbar
- **Actions**: Mark as read, delete notification

### 7. AidAssist Chatbot
- Pre-built Q&A for donors and NGOs
- Role-specific questions and answers
- Helps users navigate the platform

### 8. Admin Analytics
- Platform statistics (users, campaigns, donations)
- Monthly donation trends
- NGO performance metrics
- Category distribution
- Top campaigns

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/signup` | Public | Register new user (Donor/NGO) |
| POST | `/send-verification` | Public | Send email verification code |
| POST | `/signup-with-verification` | Public | Complete signup with verification |
| POST | `/login` | Public | Login user |
| PUT | `/change-password` | Private | Change password |
| PUT | `/profile` | Private | Update profile |
| PUT | `/profile-picture` | Private | Update profile picture |

### Campaigns (`/api/campaigns`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | Get all campaigns (with filters) |
| GET | `/public-stats` | Public | Get platform statistics |
| GET | `/my-stats` | NGO | Get NGO's statistics |
| GET | `/:id` | Public | Get campaign details |
| POST | `/` | NGO | Create campaign |
| PUT | `/:id` | NGO/Admin | Update campaign |
| DELETE | `/:id` | NGO/Admin | Delete campaign |

### Donations (`/api/donations`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/user` | Donor | Get user's donation history |

### Payments (`/api/payments`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/khalti` | Donor | Initiate Khalti payment |
| POST | `/verify/:transactionId` | Public | Verify payment and create donation |

### Impact Posts (`/api/impact`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | Get all impact posts |
| GET | `/my-posts` | NGO | Get NGO's impact posts |
| GET | `/:id` | Public | Get impact post details |
| POST | `/` | NGO | Create impact post |
| PUT | `/:id` | NGO/Admin | Update impact post |
| DELETE | `/:id` | NGO/Admin | Delete impact post |
| POST | `/:id/like` | Donor/NGO | Toggle like |
| POST | `/:id/comments` | Donor/NGO | Add comment |
| PUT | `/:postId/comments/:commentId` | User | Edit comment |
| DELETE | `/:postId/comments/:commentId` | User/Admin | Delete comment |
| POST | `/:postId/comments/:commentId/replies` | User | Add reply |
| PUT | `/:postId/comments/:commentId/replies/:replyId` | User | Edit reply |
| DELETE | `/:postId/comments/:commentId/replies/:replyId` | User/Admin | Delete reply |

### Admin (`/api/admin`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/pending-ngos` | Admin | Get pending NGO verifications |
| POST | `/verify-ngo/:id` | Admin | Approve/reject NGO |
| GET | `/campaigns` | Admin | Get all campaigns |
| DELETE | `/campaigns/:id` | Admin | Delete campaign |
| POST | `/campaigns/:id/approve` | Admin | Approve campaign |
| POST | `/campaigns/:id/reject` | Admin | Reject campaign |
| GET | `/users` | Admin | Get all users (exclude admins) |
| DELETE | `/users/:id` | Admin | Delete user (with cascade) |
| GET | `/impact-posts` | Admin | Get all impact posts |
| DELETE | `/impact-posts/:id` | Admin | Delete impact post |
| GET | `/analytics` | Admin | Get platform analytics |

### Notifications (`/api/notifications`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Private | Get user's notifications |
| GET | `/unread-count` | Private | Get unread count |
| PUT | `/:id/read` | Private | Mark notification as read |
| PUT | `/read-all` | Private | Mark all as read |
| DELETE | `/:id` | Private | Delete notification |

## Database Models

### User
```javascript
{
  role: String (donor/ngo/admin),
  email: String (unique),
  phone: String,
  password: String (hashed),
  profilePicture: String (base64),
  
  // Donor fields
  name: String,
  
  // NGO fields
  organizationName: String,
  panNumber: String,
  officialWebsite: String,
  panPhoto: String (base64),
  isVerified: Boolean,
  
  // Email verification
  emailVerified: Boolean,
  emailVerificationToken: String,
  
  status: String (active/suspended/locked),
  createdAt: Date
}
```

### Campaign
```javascript
{
  ngo: ObjectId (ref: User),
  title: String (max 14 words),
  description: String (min 20 words),
  fullDescription: String,
  category: String (Disaster Relief/Education/Healthcare/Basic Needs/Infrastructure),
  location: String,
  goal: Number,
  raised: Number (default: 0),
  urgency: String (LOW/MEDIUM/HIGH),
  image: String (base64),
  status: String (Pending/Active/Suspended/Completed),
  verified: Boolean,
  donors: Number (default: 0),
  updates: Array,
  createdAt: Date
}
```

### Donation
```javascript
{
  donor: ObjectId (ref: User, nullable),
  campaign: ObjectId (ref: Campaign),
  amount: Number,
  paymentMethod: String (khalti),
  paymentId: String,
  status: String (Completed),
  donorName: String,
  donorEmail: String,
  createdAt: Date
}
```

### ImpactPost
```javascript
{
  ngo: ObjectId (ref: User),
  content: String (min 5 words),
  images: Array (file paths, min 1),
  likes: Array ({ user, createdAt }),
  comments: Array ({
    user,
    content,
    replies: Array ({ user, content, createdAt }),
    createdAt
  }),
  likesCount: Number,
  commentsCount: Number,
  createdAt: Date
}
```

### Notification
```javascript
{
  recipient: ObjectId (ref: User),
  type: String (donation/like/comment),
  title: String,
  message: String,
  relatedId: ObjectId,
  actor: ObjectId (ref: User),
  read: Boolean (default: false),
  createdAt: Date
}
```

## Setup & Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Khalti Sandbox account

### Backend Setup

1. Navigate to backend directory:
```bash
cd api
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/aidlink
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
KHALTI_PUBLIC_KEY=your_khalti_public_key
KHALTI_SECRET_KEY=your_khalti_secret_key
KHALTI_MODE=test
KHALTI_BASE_URL=https://a.khalti.com/api/v2/
GOOGLE_SCRIPT_URL=your_google_apps_script_url
PORT=5000
NODE_ENV=development
```

4. Start backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd web
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_KHALTI_PUBLIC_KEY=your_khalti_public_key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start frontend server:
```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

## Environment Variables

### Backend (`api/.env`)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRE` - JWT expiration time (e.g., 7d)
- `KHALTI_PUBLIC_KEY` - Khalti public key (sandbox)
- `KHALTI_SECRET_KEY` - Khalti secret key (sandbox)
- `KHALTI_MODE` - test or production
- `KHALTI_BASE_URL` - Khalti API base URL
- `GOOGLE_SCRIPT_URL` - Google Apps Script URL for emails
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - development or production

### Frontend (`web/.env.local`)
- `NEXT_PUBLIC_KHALTI_PUBLIC_KEY` - Khalti public key
- `NEXT_PUBLIC_API_URL` - Backend API URL

## Deployment

- **Frontend**: Deployed on Vercel
  - Connect GitHub repository
  - Set environment variables in Vercel dashboard
  - Auto-deploys on push to main branch

- **Backend**: Deployed on Render
  - Connect GitHub repository
  - Set environment variables in Render dashboard
  - Use MongoDB Atlas for production database

## User Roles & Access

### Donor
- Browse and search campaigns
- Donate to campaigns via Khalti
- View donation history
- View and interact with impact stories (like, comment)
- Receive notifications

### NGO
- Create and manage campaigns (after admin verification)
- Post impact stories with photos
- View campaign statistics
- Reply to donor comments
- Receive donation notifications

### Admin
- Verify/reject NGO applications
- Moderate campaigns (approve, suspend, delete)
- Moderate impact posts (delete)
- Manage users (suspend, delete)
- View platform analytics
- Full access to all features

## Key Business Rules

1. **NGO Verification**: NGOs must be verified by admin before creating campaigns
2. **Campaign Deletion**: Campaigns with completed donations cannot be deleted (audit trail)
3. **Goal Completion**: Campaigns automatically marked "Completed" when goal reached
4. **Overfunding Prevention**: Donations that exceed campaign goal are rejected
5. **Cascade Deletion**: Deleting NGO removes all their campaigns, donations, and impact posts
6. **Email Verification**: 6-digit codes expire after 10 minutes
7. **File Storage**: Images converted to base64 and stored in database (PAN cards, campaign images, profile pictures)
8. **Impact Post Images**: Stored as file paths on server (up to 5 images per post)

## Technologies Used

### Frontend
- Next.js 16 (App Router)
- React 19
- TailwindCSS 4
- Framer Motion (animations)
- React Toastify (notifications)
- Chart.js (analytics charts)

### Backend
- Express.js
- Mongoose (MongoDB ODM)
- JWT (jsonwebtoken)
- Bcrypt.js (password hashing)
- Multer (file uploads)
- Axios (HTTP client)
- Validator (input validation)

### Payment
- Khalti Sandbox API

### Email
- Google Apps Script (email delivery)

## License

ISC

## Contact

For support or inquiries: teamaidlink@gmail.com
