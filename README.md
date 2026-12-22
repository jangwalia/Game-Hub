# Game Discovery

A responsive video game discovery application built with React, TypeScript, and Tailwind CSS. Browse games from the RAWG video game database, explore genres and gaming platforms, sort results, and discover games through an intuitive card-based interface.

This personal project focuses on practical React architecture, REST API integration, reusable components, and server-side data management.

## Preview

<!-- To display the project screenshot, save it as docs/screenshot.webp in this repository and uncomment the line below. -->

![Game Discovery dashboard in dark mode](./src/assets/pic.png)

## Features

- **Game discovery:** Browse game artwork, titles, supported platforms, genres, Metacritic scores, and user ratings.
- **Genre filtering:** Select a genre from the sidebar to browse matching games.
- **Platform filtering:** Filter games by platform family, such as PC, PlayStation, Xbox, or Nintendo.
- **Sorting controls:** Choose relevance, name, release date, popularity, average rating, or Metacritic score.
- **Server-side pagination:** Navigate through results in pages of 20 games, with pagination reset when filters change.
- **Light and dark themes:** Switch between themes using centralized CSS color tokens.
- **Loading skeletons:** Display placeholders for games and genres while API requests are in progress.
- **Responsive layout:** Use a flexible card grid and a genre sidebar adapted to different screen sizes.
- **Error feedback:** Display API request errors in the interface.

## Tech Stack

| Technology                          | Purpose                                         |
| ----------------------------------- | ----------------------------------------------- |
| React                               | UI components and application state             |
| TypeScript                          | Type-safe props, API responses, and data models |
| Tailwind CSS                        | Responsive layouts, styling, and theme support  |
| Axios                               | HTTP requests and centralized API configuration |
| Lucide React                        | Interface icons                                 |
| Vite                                | Development server and build tooling            |
| [RAWG API](https://rawg.io/apidocs) | Video game data and artwork                     |

## Getting Started

### Prerequisites

- Node.js and npm (a version compatible with the project's Vite setup)
- A RAWG account and API key

### Installation

1. Clone this repository using its GitHub clone URL, then open the project directory in your terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Obtain an API key from [RAWG](https://rawg.io/apidocs).
4. Create a `.env` file in the project root:

   ```env
   VITE_RAWG_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Project Architecture

The application separates HTTP configuration, data fetching, TypeScript types, and rendering. Shared filter and pagination state is managed in the parent component and passed down through props.

Key files and folders:

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── GamesList.tsx
│   ├── GameCard.tsx
│   ├── GenreList.tsx
│   ├── GenreListCard.tsx
│   ├── PlatformSelector.tsx
│   ├── SortGames.tsx
│   ├── LoadingSkeleton.tsx
│   └── GenreSkeleton.tsx
├── hooks/
│   ├── useGames.ts
│   ├── useGenres.ts
│   └── usePlatforms.ts
├── services/
│   └── api-client.ts
├── types/
│   └── gameListType.ts
├── App.tsx
└── index.css
```

### Data Flow

```mermaid
flowchart TD
    User[User selects filter or page] --> App[App: shared state]
    App --> GL[GamesList]
    GL --> Hook[useGames]
    Hook --> Client[Axios API client]
    Client --> API[RAWG API]
    API -->|Paginated results| Hook
    Hook -->|Games, loading and error state| GL
    GL --> Card[GameCard components]
```

### API Endpoints

| Endpoint                   | Purpose                                   |
| -------------------------- | ----------------------------------------- |
| `/games`                   | Retrieve paginated, filtered game results |
| `/genres`                  | Retrieve available game genres            |
| `/platforms/lists/parents` | Retrieve platform families                |

The games endpoint accepts pagination, genre, platform, and ordering parameters. Filtering and sorting are handled by the API instead of being limited to the currently loaded page.

## Concepts Practised

- React hooks: `useState` and `useEffect`
- Custom hooks and separation of concerns
- TypeScript interfaces and typed API responses
- Lifting state up and controlled components
- Parent-child communication through callback props
- Server-side filtering, sorting, and pagination
- Conditional rendering, loading states, and error handling
- Responsive CSS Grid and Flexbox layouts
- CSS variables and theme-aware styling

## Planned Improvements

- Connect the existing search field to the RAWG search endpoint.
- Consolidate filter, sorting, search, and pagination state into a query object.
- Cancel obsolete requests to prevent stale results during rapid filter changes.
- Introduce TanStack Query for server-state management and caching.
- Add game details pages and routing.
- Add automated tests and production-ready API integration.

## API Key and Data Attribution

Keep `.env` out of version control. Vite exposes `VITE_` variables to the browser, so this setup is suitable for local learning but should not be treated as secret storage. A production version should keep the API key on a backend or server-side proxy.

Game data and artwork are provided by [RAWG](https://rawg.io/). Include an active RAWG attribution link in the application wherever its data is used, in accordance with its [API terms](https://rawg.io/apidocs).

## Author

**Jang Walia** — personal React and TypeScript portfolio project.
