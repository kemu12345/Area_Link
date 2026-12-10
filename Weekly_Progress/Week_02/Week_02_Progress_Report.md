# AreaLink Week 2 Progress Report

## System Architecture

AreaLink uses a three-tier architecture:

```mermaid
flowchart LR
    D[Donor] --> W[Next.js Web Application]
    N[NGO] --> W
    A[Admin] --> W

    W -->|HTTP REST API| E[Express API]
    E -->|Mongoose| M[(MongoDB)]
    E --> K[Khalti Payment Service]
    E --> G[Email Verification Service]

    subgraph Frontend
        W
    end

    subgraph Backend
        E
        K
        G
    end

    subgraph Data
        M
    end
```

The Next.js application provides role-based donor, NGO, and admin interfaces. The Express API handles authentication, authorization, campaigns, donations, payments, impact posts, notifications, uploads, and administration. MongoDB stores users, campaigns, donations, impact posts, and notifications.

## Module Breakdown

| Module | Responsibility |
|---|---|
| Authentication | Signup, email verification, login, passwords, JWTs, and profile access |
| Donor | Campaign discovery, donation flow, profile, stories, and dashboard |
| NGO | Campaign creation and management, impact reporting, profile, and dashboard |
| Admin | NGO verification, campaign and user administration, and platform analytics |
| Campaign | Campaign validation, search, lifecycle, and fundraising totals |
| Donation | Donation records and payment verification |
| Payment | Khalti payment initiation and verification |
| Impact | NGO impact posts, likes, comments, and replies |
| Notification | In-app alerts for relevant platform activity |
| Upload | PAN cards and campaign or impact images |

## Use-Case Diagram

```mermaid
flowchart TB
    Donor((Donor))
    NGO((NGO))
    Admin((Admin))

    Donor --> UC1[Register and verify email]
    Donor --> UC2[Browse campaigns]
    Donor --> UC3[Donate through Khalti]
    Donor --> UC4[View profile and impact stories]

    NGO --> UC5[Register and submit PAN documents]
    NGO --> UC5A[Wait for admin verification]
    NGO --> UC6[Create and manage campaigns]
    NGO --> UC7[Publish impact posts]

    Admin --> UC8[Verify NGOs]
    Admin --> UC9[Manage users and campaigns]
    Admin --> UC10[View platform analytics]

    UC8 --> UC5A
```

## Main Activity: Donation Journey

```mermaid
sequenceDiagram
    actor Donor
    participant Web as Next.js Frontend
    participant API as Express API
    participant DB as MongoDB
    participant Khalti

    Donor->>Web: Open campaign
    Web->>API: GET campaign details
    API->>DB: Fetch campaign
    DB-->>API: Campaign data
    API-->>Web: Campaign details
    Donor->>Web: Enter donation amount
    Web->>API: Initiate payment
    API->>Khalti: Create payment request
    Khalti-->>API: Payment URL/details
    API-->>Web: Redirect information
    Donor->>Khalti: Complete payment
    Khalti-->>API: Payment result
    API->>DB: Record donation and update campaign
    API-->>Web: Payment success
    Web-->>Donor: Confirmation
```

## Main Activity: NGO Registration

```mermaid
flowchart TD
    A[NGO opens signup] --> B[Enter organization details]
    B --> C[Submit registration]
    C --> D[API sends verification email]
    D --> E[NGO enters verification code]
    E --> F[Upload PAN card and enter PAN number]
    F --> G[API validates and creates pending NGO account]
    G --> H[Admin reviews NGO documents]
    H --> I{Approved?}
    I -->|Yes| J[NGO account activated]
    I -->|No| K[NGO remains unverified]
```

## Main User Journeys

1. Donor registration and login.
2. Donor campaign discovery and filtering.
3. Donor payment through Khalti and confirmation.
4. NGO registration, document submission, and verification waiting.
5. NGO campaign creation and impact reporting.
6. Admin NGO verification and platform management.

## What I Completed

- Reviewed the Next.js frontend, Express API, MongoDB models, role routes, and service boundaries.
- Documented a three-tier system architecture.
- Identified responsibilities for authentication, donor, NGO, admin, campaign, donation, payment, impact, notification, and upload modules.
- Prepared use-case, donation, and NGO registration diagrams.
- Documented the six main user journeys.

## Problems Faced and Solutions

- Problem: The working tree contains unrelated source changes and merge conflicts.
- Solution: Week 02 documentation was prepared separately from application source changes.

## Testing Performed

- Test: Requested the Next.js verification route over HTTP.
- Expected result: The verification page should render without a React component export error.
- Actual result: The route returned HTTP 200 and rendered the verification form.

- Test: Checked the API health route.
- Expected result: The API should return a successful health response.
- Actual result: `http://localhost:5001/api/health` returned HTTP 200 with status `OK`.

## GitHub Commit

Add the commit hash or link after pushing this week's documentation.

## Screenshots

Relevant screenshots should be stored in `Weekly_Progress/Week_02/Screenshots/` when available.

## Notes

Actual application source code remains under `apps/web` and `apps/api`. This week is limited to system analysis and architecture documentation.
