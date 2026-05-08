# Content Broadcasting System — Frontend

A scalable, production-grade frontend application built with **Next.js 16**, **Tailwind CSS v4**, and **TanStack Query**. Designed for educational environments where teachers upload instructional content and principals review and approve it before public broadcasting.

---

## 🚀 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router) |
| **Styling** | Tailwind CSS v4 & shadcn/ui |
| **State Management** | TanStack Query (React Query) & Context API |
| **Form Handling** | React Hook Form & Zod Validation |
| **HTTP Client** | Axios |
| **Notifications** | Sonner Toasts |

---

## ✨ Features

- **🔐 Role-Based Access Control (RBAC):** Secure routing and state management for Teachers and Principals via Context API.
- **👨‍🏫 Teacher Workflow:** Dashboard for content creation, file upload validation, and tracking personal content history.
- **🎓 Principal Workflow:** Streamlined review queue for approving or rejecting pending content submissions.
- **📡 Public Broadcasting:** Dedicated page for viewing all approved educational content.
- **🔍 Search & Discovery:** Integrated filtering, search, and pagination for large datasets.
- **⚡ Performance Optimized:** Skeleton loading states, React Query caching, and memoized components.
- **🌓 Modern UI:** Responsive dashboard architecture, dark-mode ready, built with reusable shadcn/ui components.

---

## 🛠️ Architecture

### API Integration Strategy

All API calls are abstracted into a dedicated **Services Layer**. No direct API calls are made inside UI components — this ensures the backend can be swapped or updated without touching component logic.

### Folder Structure

```
src/
├── app/          # Next.js App Router (Routes & Pages)
├── components/   # Atomic UI & shadcn/ui components
├── context/      # Authentication & Global state
├── hooks/        # Custom React hooks (useAuth, useFetch, etc.)
├── layouts/      # Dashboard & Public layout wrappers
├── services/     # API abstraction layer (Axios instances)
├── lib/          # Configs (Zod schemas, helper libraries)
├── mock/         # Mock data for development and demo
└── utils/        # Formatting & Utility functions
```

### Role-Based Routing

| Role | Protected Routes |
| :--- | :--- |
| **Teacher** | `/teacher/dashboard`, `/teacher/upload`, `/teacher/my-content` |
| **Principal** | `/principal/dashboard`, `/principal/approvals`, `/principal/all-content` |

---

## 🚦 Getting Started

**1. Clone the repository:**

```bash
git clone https://github.com/Mridul9A/content-broadcast-system.git
cd content-broadcast-system
```

**2. Install dependencies:**

```bash
npm install
```

**3. Set up environment variables:**

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_API_URL=your_api_endpoint
```

**4. Run the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 🔑 Demo Credentials
Open [https://content-broadcast-system-vert.vercel.app/auth/login](https://content-broadcast-system-vert.vercel.app/auth/login) to view the app.


| Role | Email | Password |
| :--- | :--- | :--- |
| **Teacher** | teacher@gmail.com | 123456 |
| **Principal** | principal@gmail.com | 123456 |

---

## 🛡️ Edge Cases Handled

- **Validation:** Strict file size limits and invalid image upload prevention via Zod schemas.
- **Auth:** Invalid login handling and unauthorized route protection with redirects.
- **UX:** Empty states, loading skeletons, and graceful broken API response handling.
- **Performance:** Overflow-safe responsive tables and minimal unnecessary state updates.

---

## 🔮 Future Improvements

- **Real Backend:** Transition from mock services to a live production API.
- **Cloud Storage:** Integration with AWS S3 or Cloudinary for media storage.
- **Real-time:** WebSocket support for instant approval notifications.
- **Analytics:** Advanced reporting dashboard for content engagement and views.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).