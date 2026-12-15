# Audio Pitara API

Backend for **Audio Pitara**, an Indian audio-entertainment app with Hindi and regional-language podcasts, audiobooks, audio dramas, and short stories. This single Node.js/Express service powers both the listener mobile/web apps and the internal CMS. It handles listener sign-up with email/mobile OTP and social login, a configurable home feed, playback state ("continue listening"/resume), playlists and favourites, reviews with comments and likes, episode Q&A and polls, and push notifications. On the content side, it imports shows from external podcast RSS feeds (Megaphone), copies the audio and artwork into S3, generates resized image variants, and publishes iTunes-style RSS feeds back out.

---

## Features

**Listener app**
- Account sign-up and login: email + password via Passport-local, email OTP, mobile OTP over a DLT-registered SMS gateway, and Google/Facebook sign-up path.
- Profile management, preferred-category onboarding, country list, account-deletion requests.
- Dynamic home page built from CMS-defined **sections** (order, visibility, length/days), banners, "Trending / Top 10 / New releases", and language and genre shelves (Hindi, Marathi, Gujarati, Bengali, Punjabi, Bhojpuri…).
- Show and episode detail, browse by category, language, or slug, and full-text/regex search with per-user search history.
- **Continue listening** and **resume playback**: per-episode progress, completion, and listen counts.
- Playlists (create, add/remove episodes, favourite show), favourite episodes.
- Reviews and ratings per show and episode (v3: threaded comments, likes on reviews and comments, reporting).
- Episode **Q&A and polls** with start/end dates and per-choice responses.
- In-app notification inbox (read/unread) plus FCM push (per-device batches and topic broadcast).
- Coin balance per user (reward points).

**CMS / content pipeline**
- Create, edit, publish, and unpublish shows and their episodes, and bulk-publish episodes.
- **RSS import**: fetch a podcast feed, diff against already-imported episode GUIDs, normalise metadata (duration, season/episode numbering, categories), and upload audio and artwork to S3 (multipart, concurrency-limited queue).
- **RSS export**: `GET /rss/:showId` renders an iTunes-compatible RSS 2.0 feed from the database.
- Image upload to S3 with automatic generation of 8 resized variants via `sharp`.
- Home-page section and banner ordering, categories, sub-categories, genres, languages, email templates.
- Transactional HTML emails (OTP, login alert, welcome, new show/episode, podcast-creator application) via SMTP.
- Google Analytics 4 event report (GA4 Data API) for the CMS dashboard.

---

## Tech stack

| Area | Choice |
|---|---|
| Runtime / framework | Node.js, Express 4 |
| Database | MongoDB (Atlas) via Mongoose 7 |
| Auth | Passport-local + bcrypt, JWT (`jsonwebtoken`), email/SMS OTP |
| Storage / media | AWS S3 (`aws-sdk` v2, `@aws-sdk/lib-storage` multipart), `multer`, `sharp`, `music-metadata`, `mp3-duration` |
| Feeds | `rss-parser` (import), `xmlbuilder` (export), `cron` (feed scheduler) |
| Messaging | Firebase Admin SDK (FCM), Nodemailer (SMTP), HTTP SMS gateway |
| Analytics | `googleapis` (GA4 Analytics Data API) |
| Tooling | nodemon, pm2 |

---

## Architecture

Classic layered Express app: **routes → controllers → business layer → DAL → Mongoose models**.

```
.
├── server.js                 # Express bootstrap, middleware, router mounting (port 3500)
├── src/
│   ├── config/database.js    # Mongoose connection
│   ├── routes/               # 40 routers, one per resource (*.router.js)
│   ├── middlewares/          # token check, OTP + email senders, validation
│   ├── controllers/          # HTTP handlers (<resource>.controller/index.js)
│   ├── business.layer/       # domain logic / orchestration per resource
│   ├── dal/                  # data-access functions (queries, $push/$pull updates)
│   └── models/               # Mongoose schemas
├── utils/
│   ├── auth.js               # JWT generation
│   ├── helper/               # RSS import pipeline (showPayload.js), RSS export (showModifier.js),
│   │                         # cron expression builder, slug/duration helpers, response helpers
│   └── validator/
└── uploads/                  # multer temp dir (files are pushed to S3, then removed)
```

### Request flow

```mermaid
flowchart LR
    A[Mobile / Web app<br/>CMS] -->|HTTPS + Bearer token| B[Express server.js]
    B --> C[Router<br/>src/routes]
    C --> D[checkDeviceToken<br/>middleware]
    D --> E[Controller]
    E --> F[Business layer]
    F --> G[DAL]
    G --> H[(MongoDB)]
    E -.-> S3[(AWS S3)]
    E -.-> FCM[Firebase Cloud Messaging]
    E -.-> SMTP[SMTP / SMS gateway]
    E -.-> GA[GA4 Data API]
```

### RSS import pipeline

```mermaid
flowchart LR
    U[CMS: feed URL] --> P[rss-parser]
    P --> D{Already imported?<br/>compare GUIDs in Show_Feeds}
    D -->|new episodes| N[normalise metadata<br/>slug, duration, numbering]
    N --> Q[promise-queue]
    Q --> S3[download audio/art → S3 multipart upload]
    S3 --> M[(Shows_Episodes)]
```

---

## Key API endpoints

All routes are prefixed as shown. Most routers require `Authorization: Bearer <token>`. Responses use the shape `{ status, statusCode, result | message }`.

**Auth & users** (`/api/users`)
| Method | Path | Purpose |
|---|---|---|
| POST | `/signup`, `/google-signup`, `/user-signup` | Register (server or social sign-up) |
| POST | `/email_login` | Password check, then email OTP |
| POST | `/email_verify`, `/mobile_verify` | Verify OTP, issue token |
| POST | `/mobile_otp` | Send SMS OTP |
| POST | `/email-password-forgot`, `/mobile-password-forgot` | Start password reset |
| POST | `/updatePassword` | Change password (current password required) |
| POST | `/category-update` | Save preferred categories |
| GET  | `/getCountry` | Country / dial-code list |
| POST | `/user-delete-requested` | Request account deletion |

**OTP & email** (`/api/otp`)
| POST | `/send-otp`, `/verify` | Pre-registration email OTP |
|---|---|---|
| POST | `/send-email`, `/login`, `/signup`, `/show`, `/episode`, `/podcast` | Transactional emails |

**Shows & episodes** (`/api/shows`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/`, `/:id`, `/slug/:slug`, `/detail/:showId` | Show detail |
| GET | `/episodes/:show_id`, `/single/episode/:ep_id` | Episodes |
| GET | `/category/:categoryId`, `/language/:languageId`, `/search/:name` | Browse / search |
| POST / PUT / DELETE | `/`, `/:id`, `/episode/:show_id/:episode_id` | CMS CRUD |
| POST | `/episode-publish/:id` | Bulk publish episodes |
| POST | `/fetch-shows` | Import / diff an RSS feed |

**Home & discovery**
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/home-page`, `/api/home-page/v2`, `/api/home-page/v2/:id` | CMS-driven home sections (paginated) |
| POST | `/api/home-page/order` | Reorder sections |
| GET | `/api/home/newReleases`, `/api/home/TrendingNow`, `/api/home/top10shows` | Shelves |
| GET/POST/DELETE | `/api/home/banner-shows`, `/api/home/add-banner`, `/api/home/banner/:id` | Banners |
| GET | `/api/search/Shows`, `/api/search/Episodes` | Search |
| CRUD | `/api/category`, `/api/showcategory`, `/api/genres`, `/api/languages`, `/api/artists` | Taxonomy |

**Listening & library**
| Method | Path | Purpose |
|---|---|---|
| POST / GET | `/api/ContinueListening`, `/api/ContinueListening/v3/user/:id` | Progress tracking |
| CRUD | `/api/resumePlayback` | Resume position |
| CRUD | `/api/playlists`, `/api/playlists/addEpisodes`, `/api/playlists/user/:user_id` | Playlists |
| POST / GET | `/api/favEpisode`, `/api/favEpisode/user/:userId` | Favourite episodes |
| GET / POST | `/api/searchHistory/v2/user/:UserId` | Search history |
| GET / POST | `/api/coin/:userId`, `/api/coin/:userId/add/:n` | Coins |

**Community**
| Method | Path | Purpose |
|---|---|---|
| CRUD | `/api/v3/reviews`, `/api/v3/reviews/show/:show_id`, `/api/v3/reviews/episode/:episode_id` | Reviews and ratings |
| POST | `/api/v3/reviews/likes/:reviewId`, `/api/v3/reviews/:reviewId/comments` | Likes and comments |
| CRUD | `/api/qa/add-question`, `/api/qa/questions/:showId`, `/api/qa/:episodeId/poll` | Q&A and polls |
| POST / GET | `/api/report` | Report a review or reply |

**Notifications, media, analytics, feeds**
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/notification/fcm/v1`, `/api/notification/fcm/v1/subscribe` | Push (batched / topic) |
| GET | `/api/userNotification/:user_id`, `/api/userNotification/unreadNotification/:user_id` | Inbox |
| POST | `/api/upload/s3-upload`, `/api/upload/v2/s3-upload` | Upload to S3 (v2 = 8 resized variants) |
| POST | `/api/analytics/get-events` | GA4 event report |
| GET | `/rss/:id` | Public RSS 2.0 / iTunes feed for a show |
| GET / PUT | `/rss/feed/:show` | Feed import schedule config |

---

## Data model (MongoDB collections)

| Model | Key fields | Notes |
|---|---|---|
| `User` | name, email, phone, password (bcrypt), DOB, gender, signupType, categories, device/web push tokens, notification prefs | Listener account |
| `Shows_Episodes` | show metadata (slug, language, type, access type, categories, genres, artists, publish date/time, RSS slug), `episodes[]` | **Episodes are embedded sub-documents** of the show |
| `Show_Feeds` | feed_url, show_id, imported episode GUID map, publish frequency/time/day | Drives RSS import and diffing |
| `HomePage` / `HomeSection` / `Banner` | section name, slug, order, visibility, length, show list | CMS-driven home layout |
| `Category`, `ShowCategory`, `Genre`, `Language`, `Artist` | name, slug, image/icon/banner, colour | Taxonomy |
| `Listen`, `Resume` | user_id, episode progress, duration, completion, counts | Playback state |
| `Playlist`, `favEpisode` | user_id, episodes, favourite flag | Library |
| `Reviewv3`, `Like`, `Report` | rating, text, comments[], likes[] | Community |
| `Question` | show/episode, query, poll choices, responses, start/end date, answers[] | Q&A and polls |
| `Notification`, `userNotification` | title, image, message, show/episode; per-user read/clicked | Inbox |
| `Coin` | userId, coins, episodes played | Rewards |
| `Template`, `Media`, `Podcast`, `delete`, `preregister`, `Country` | — | Email templates, media library, creator applications, deletion requests, pre-registration OTP, countries |

---

## Getting started

### Prerequisites
- Node.js 18+ and npm
- A MongoDB database (Atlas or local)
- An AWS S3 bucket and IAM credentials
- Firebase project (Admin SDK service account) for push notifications
- Google Cloud service account with GA4 Data API access (for `/api/analytics`)
- `ffmpeg` on `PATH` (used by `fluent-ffmpeg` for audio handling)

### Configuration

Create a `.env` file in the repo root. Right now the code reads only the S3 settings (`BUCKET_*`, `S3_BUCKET`) and `PROPERTY_ID` from the environment. The other variables below are being moved out of the source into `.env`, which is still in progress.

```bash
# Server
PORT=3500

# Database
MONGODB_URI=<your-mongodb-connection-string>

# Auth
JWT_SECRET=<random-64-byte-hex>

# AWS S3
BUCKET_KEY=<aws-access-key-id>
BUCKET_SECRET_ACCESS_KEY=<aws-secret-access-key>
BUCKET_REGION=<aws-region>
S3_BUCKET=<bucket-name>

# Email (SMTP)
SMTP_HOST=<smtp-host>
SMTP_PORT=465
SMTP_USER=<smtp-user>
SMTP_PASS=<smtp-password>

# SMS gateway
SMS_USERNAME=<sms-username>
SMS_PASSWORD=<sms-password>
SMS_SENDER_ID=<sender-id>
SMS_DLT_ENTITY_ID=<dlt-entity-id>
SMS_DLT_TEMPLATE_ID=<dlt-template-id>

# Google Analytics 4
PROPERTY_ID=<ga4-property-id>
```

Two service-account JSON files are required. Keep them out of version control:

| Path | Used by |
|---|---|
| `src/config/analytics/<google-service-account>.json` | `src/business.layer/analytics.buisness/index.js` (GA4 Data API) |
| `utils/google/service/<firebase-adminsdk>.json` | `src/controllers/notification.controller/index.js` (FCM) |

### Run

```bash
npm install
npm run dev        # nodemon server.js  → http://localhost:3500
# or
node server.js
```

---

## What I built / key engineering decisions

- **Layered architecture** (`routes → controllers → business.layer → dal → models`) applied consistently across ~40 resources, which keeps HTTP concerns out of query code.
- **RSS ingestion with idempotent diffing.** Each imported feed stores a map of episode GUIDs (`Show_Feeds.episodes`). Re-imports only process GUIDs not seen before, and episode numbering is re-derived from publish date when the feed's own numbering is missing or duplicated (`utils/helper/uniquePayload.js`, `FeaturedStreaming.controller#fetchImportShows`).
- **Media pipeline to S3.** Audio and artwork from feeds are re-hosted on S3 with `@aws-sdk/lib-storage` parallel multipart uploads (queue size 4, ~5 MB parts), and a `promise-queue` serialises the per-episode work. Episode duration is computed from the MP3 when the feed doesn't provide it (`utils/helper/showPayload.js`).
- **Responsive images.** One upload fans out into 8 `sharp`-resized variants (100 px to 2048 px) uploaded in parallel with `Promise.all` (`file.controller#V2s3UploadHandler`).
- **RSS export.** Shows in MongoDB are rendered back to iTunes-compatible RSS 2.0 with `xmlbuilder`, so content can be syndicated to other podcast platforms (`utils/helper/showModifier.js`, `GET /rss/:id`).
- **Push at scale.** FCM sends are chunked into batches of 500 device tokens. Topic subscription is batched at 1000 tokens, and a topic broadcast path covers "new episode" alerts (`notification.controller`).
- **Schedule-driven feed sync.** Per-feed cron expressions are generated from human settings (daily, weekly, or bi-weekly at a given time in Asia/Kolkata) with the `cron` library (`utils/helper/cronExpression.js`, `rss.controller#updateSchedule`).
- **CMS-driven home feed.** The home screen is data, not code. Sections, order, visibility, and banners are documents the CMS edits, with paginated section endpoints for the app (`homePage.*`).
- **Embedded episodes.** Episodes live inside the show document, so a show page loads in one read. Episode-level operations use `arrayFilters` (`episodes.$[i]`), positional projection, and `$pull` instead of rewriting the array (`src/dal/FeaturedStreaming.dal.js`).

---

## License

Licensed under the Apache License 2.0. See [LICENSE](LICENSE).
