# Technical Documentation & Frontend Development Report

This document outlines the frontend engineering blueprint for the Modern News Portal Web Application (**Chronicle Portal**). Inspired by global media systems (CNN, BBC News, Al Jazeera, ESPN, and eKantipur), the frontend is built using **React.js (Vite)**, **Bootstrap 5**, **HTML5**, and custom **External CSS** without utilizing Tailwind CSS.

---

## 1. Project Objectives & Scope
The platform provides a responsive, high-performance, and visually engaging experience. Key objectives include:
*   **Visual Prominence:** Establishing an editorial visual hierarchy mirroring global networks (breaking news tickers, large hero cards, and multi-category layout blocks).
*   **Interactive Engagement:** Real-time bookmark tracking, theme switches (light/dark modes), live reader commenting engines, and mock premium membership gating systems.
*   **Readability & Aesthetics:** Curated typography pairings (Poppins for headlines, Inter for body copy) and balanced spacing heights.
*   **Accessibility & SEO:** Semantic markup layout schemes, keyboard navigation bypasses, ARIA annotations, and Open Graph content structures.

---

## 2. Global News Platforms Reference Analysis
The UI designs are informed by structural patterns from industry leaders:
*   **CNN (Visual Hierarchy):** Asymmetric layout patterns featuring large featured story cards adjacent to smaller secondary lists.
*   **BBC News (Typographical Cleanliness):** High contrast, optimized line-height (1.6 to 1.8), and generous white space.
*   **Al Jazeera (Editorial Balance):** Immersive article body pages containing wide header images, clear author roles, and social sharing links.
*   **ESPN (Dynamic Sports Modules):** Dark-themed sidebar grids displaying real-time sports results with live progress pulses.
*   **eKantipur (Structured Categorization):** Dynamic category routing (Politics, Business, Sports, Entertainment) allowing viewers to browse regionally organized content.

---

## 3. Technology Stack & Directory Architecture

### Core Tech Stack
1.  **Framework:** React.js 19 via Vite (for fast HMR compilation and asset bundling).
2.  **Scripting:** JavaScript ES6+ handles state management, local bookmark filters, and dynamic rendering.
3.  **Grid & Forms:** Bootstrap 5.3 handles responsive columns (`col-md-7`, `col-lg-4`), headers, form elements, and basic layouts.
4.  **Styling:** External CSS (`src/index.css`) manages variables, dark mode settings, keyframe tickers, and hover zooms.
5.  **Icons:** `react-icons` (FaSun, FaMoon, FaCrown, FaBookmark, FaEnvelope, FaLock, etc.) for UI indications.

### Directory Mapping
```text
Newsportal/
├── index.html              # HTML5 index with SEO & Open Graph headers
├── vite.config.js          # Vite compilation configurations
├── package.json            # Scaffolding and custom dependencies
├── src/
│   ├── main.jsx            # React root mounting node
│   ├── App.jsx             # Main Router and layout assembly
│   ├── index.css           # Core Design System, Variables, Animations
│   ├── App.css             # Cleared boilerplate stylesheet
│   ├── context/
│   │   └── AppContext.jsx  # Global State (Theme, Auth, Bookmarks, Comments)
│   ├── data/
│   │   └── newsData.js     # Structured mock database of 12 categories
│   ├── components/
│   │   ├── Navbar.jsx      # Sticky Glassmorphism Header
│   │   ├── Ticker.jsx      # Breaking News scrolling marquee
│   │   ├── HeroSlider.jsx  # Pure React Carousel slider
│   │   ├── NewsCard.jsx    # Card component with hover scaling
│   │   ├── SidebarWidgets.jsx # Trending feed, live scores, and newsletters
│   │   ├── Footer.jsx      # Multi-column semantic footer
│   │   └── PremiumGate.jsx # Payment/Subscription access wall
│   └── pages/
│       ├── Home.jsx        # Homepage with layout configurations
│       ├── ArticleDetail.jsx # Reader View, social shares, and comments feed
│       ├── Category.jsx    # Category filtering & List/Grid togglers
│       ├── Bookmarks.jsx   # Personalized dashboard
│       ├── Login.jsx       # Validation-supported Login
│       ├── Signup.jsx      # Strength-detecting Registration
│       └── Membership.jsx  # Subscriptions pricing and checkout
```

---

## 4. Design System & Spacing Metrics
The design system enforces typographical constraints and theme colors using custom CSS properties on the `:root` and `[data-theme='dark']` selectors:

### Color Palette Specification
| Token Name | Light Mode | Dark Mode | Usage Description |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#ffffff` | `#121212` | Main page background |
| `--bg-secondary`| `#f8f9fa` | `#1c1c1e` | Sidebar backgrounds, input fields, footer |
| `--bg-card` | `#ffffff` | `#1c1c1e` | News cards, dropdown menus, modals |
| `--text-primary`| `#1a1a1a` | `#f5f5f7` | Headlines, primary text contents |
| `--text-secondary`| `#555555`| `#a1a1a6` | Subheadings, summaries, meta labels |
| `--border-color`| `#e9ecef` | `#2c2c2e` | Card dividers, input outlines, footers |
| `--primary-accent`| `#d32f2f` (Crimson)| `#ff453a` (Vibrant)| Breaking news items, active buttons |
| `--accent-gold` | `#d4af37` (Gold) | `#d4af37` (Gold) | Premium crowns, subscriptions |

### Typography Hierarchy
*   **Body Text:** `Inter` (sans-serif) for article reading and forms.
*   **Headings:** `Poppins` (sans-serif) for titles.
*   **Sizes:**
    *   *Main Editorial Headlines:* `32px` to `48px` (`h1` / `display-5`)
    *   *Section Titles:* `24px` to `32px` (`h2`)
    *   *Secondary Headings:* `20px` to `24px` (`h3` / `h4`)
    *   *Standard Body Paragraphs:* `16px` to `18px` with a `1.6` to `1.8` line-height.
    *   *Metadata & Labels:* `11px` to `13px` (`0.75rem`).

### Grid & Border Radius Constants
*   **Spacing:** Section vertical padding ranges from `40px` to `80px` (`py-5`). Card components use `20px` to `30px` margins (`mb-4` / `g-4`).
*   **Corners:** Custom border-radius:
    *   `--radius-sm: 8px` (Buttons, small inputs)
    *   `--radius-md: 12px` (Cards, dropdown listings)
    *   `--radius-lg: 18px` (Hero sliders, subscription screens)

---

## 5. Homepage Structure & Page Blueprints

### Sticky Header & Navbar
A sticky header containing branding, main links (Politics, Sports, Tech, Business, International, Government), a search bar, theme toggles, and user options. It uses glassmorphism:
```css
.glass-effect {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background-color: var(--navbar-bg);
  border-bottom: 1px solid var(--border-color);
}
```

### Breaking News Ticker
Located below the navbar, it contains a marquee of top headlines that pauses on mouse hover.
```css
@keyframes ticker {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-100%, 0, 0); }
}
.ticker {
  display: inline-block;
  animation: ticker 35s linear infinite;
}
.ticker:hover {
  animation-play-state: paused;
}
```

### Featured Hero Slider
A carousel showcasing primary stories with overlay gradients (`linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%)`) to maintain high contrast behind text overlays.

### Asymmetric Grid Layouts
*   **Politics (Asymmetric Grid):** A large featured card (7-column layout) paired with a vertical list of three secondary card headers (5-column layout).
*   **Sports & Science (Two-Column Blocks):** Two columns splitting the screen, highlighting sports articles on the left and technology updates on the right.
*   **Editorial coverage (Multi-column list):** A 3-column row displaying standard cards with hover-elevations.

---

## 6. Page Routing Blueprint
*   `GET /` ── **Home:** Renders slider, ticker, and category grids.
*   `GET /article/:id` ── **Article Detail:** Displays metadata, content, and the comments feed. It hides premium content under a lock screen if the reader lacks subscription access.
*   `GET /category/:categoryName` ── **Category:** Lists articles in a category or search results. Includes toggles for list/grid layouts and pagination controls.
*   `GET /bookmarks` ── **Bookmarks:** Shows bookmarked articles.
*   `GET /membership` ── **Membership:** Subscription plans, FAQs, and active subscription status.
*   `GET /login` & `GET /signup` ── **Authentication:** Input validation forms and password strength checkers.

---

## 7. Interactive Features & Animations

### Real-Time Password Strength Checker
Analyzes password inputs based on character length, digits, uppercase letters, and special characters. It updates a strength bar with classes `bg-danger`, `bg-warning`, `bg-info`, or `bg-success`.

### Interactive Bookmark Engine
Managed by a global context (`AppContext.jsx`) and synced to `localStorage`. Viewers can add or remove stories across pages, with changes reflected instantly on cards and in the Bookmarks dashboard.

### Premium Content Access Gate
If `article.isPremium` is flagged and the reader is not logged in or subscribed, the page limits readable text using dynamic blurring:
```html
<div class="user-select-none opacity-40" style="filter: blur(3px); pointer-events: none;">
  <!-- Partial content preview -->
</div>
<PremiumGate />
```
Subscribing on the membership page updates the user's status in the app context, unlocking premium articles instantly.

### Multi-Mode Layout Toggler
Toggles layout views on the `/category` route, swapping grid cards for list items.
```javascript
const [viewMode, setViewMode] = useState('grid'); // Swap CSS class layouts
```

---

## 8. SEO & Accessibility Integration

### Accessibility (a11y) Actions
*   **Keyboard Navigation Bypass:** A hidden accessibility button at the top of the body lets keyboard readers skip navigation links.
    ```html
    <a href="#root" class="visually-hidden-focusable bg-danger text-white p-3 position-absolute z-3 start-50 translate-middle-x">Skip to Main Content</a>
    ```
*   **ARIA Labels:** Form inputs utilize ARIA labels (`aria-label="Search news..."`, `aria-label="Toggle dark mode"`).
*   **Heading Structure:** Document headings follow hierarchical levels (`h1` for main titles, `h2` for section dividers, `h3` for cards).
*   **Readable Contrast:** Card badges maintain high color-to-text ratios.
*   **Focus Outlines:** Focus indicators are customized using red outlines:
    ```css
    .form-control-theme:focus {
      border-color: var(--primary-accent);
      box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.15);
    }
    ```

### Search Engine Optimization (SEO)
*   **Viewport Settings:** Standardizes responsive mobile layout sizes.
*   **Descriptive HTML tags:** Implements `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, and `<footer>` elements.
*   **Semantic SEO Meta Tags:** Includes page descriptions, search keywords, and author markers.
*   **Social Graph Protocols:** Includes Open Graph (`og:title`, `og:description`, `og:image`) and Twitter Card attributes for high-fidelity social previews.

---

## 9. Future Scalability & Backend Integration Guide
The frontend application is structured for integration with a backend server:

### REST API Integration Plan
Create an API utility file (`src/utils/api.js`) using standard Fetch requests or Axios client interceptors to replace mock data calls:
```javascript
// src/utils/api.js example setup
const API_URL = import.meta.env.VITE_API_URL || 'https://api.chronicleportal.com/v1';

export const fetchArticles = async (category = '', page = 1) => {
  const response = await fetch(`${API_URL}/articles?category=${category}&page=${page}`);
  if (!response.ok) throw new Error('API communication error');
  return response.json();
};

export const fetchArticleById = async (id) => {
  const response = await fetch(`${API_URL}/articles/${id}`);
  return response.json();
};
```

### JWT-Based Session Management
Implement token storage inside HTTP-only Cookies or secure localStorage keys to support persistent authentications:
```javascript
// Auth Context Integration example
const handleLogin = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  if (response.ok) {
    const data = await response.json();
    localStorage.setItem('auth_token', data.token); // Store JWT token
    setUser(data.user);
  }
};
```

### Real-Time Comment Streaming via WebSockets
To support live chat and comments during breaking news events, replace context-level states with WebSocket integrations:
```javascript
// Comment Feed WebSocket streaming example
import { useEffect } from 'react';

export const useArticleCommentsWS = (articleId, onCommentReceived) => {
  useEffect(() => {
    const ws = new WebSocket(`wss://api.chronicleportal.com/ws/articles/${articleId}/comments`);
    
    ws.onmessage = (event) => {
      const newComment = JSON.parse(event.data);
      onCommentReceived(newComment);
    };

    return () => ws.close();
  }, [articleId]);
};
```

### Edge CDN Caching
Optimize site load times by caching article lists on content delivery networks (e.g., Cloudflare, Vercel Edge) using `Cache-Control` header settings:
```text
Cache-Control: public, max-age=60, s-maxage=600, stale-while-revalidate=30
```
This serves cached content immediately to site visitors while fetching background revisions.
