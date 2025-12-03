# Rick and Morty API - React Application

A modern React + TypeScript application showcasing the Rick and Morty API with professional architecture, state management using TanStack Query, and responsive UI.

## Features

✅ **Character Listing** - Browse and explore all characters from Rick and Morty  
✅ **Search Functionality** - Search characters by name with real-time results  
✅ **Character Details** - View detailed information about each character  
✅ **Episode List** - See all episodes where a character appeared  
✅ **Pagination** - Navigate through pages of characters  
✅ **Error Handling** - Comprehensive error boundaries and error messages  
✅ **Loading States** - Smooth loading indicators throughout the app  
✅ **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **React** 19.2 - UI library
- **TypeScript** 5.9 - Type safety
- **Vite** 7.2 - Fast build tool & dev server
- **React Router** 6.20 - Client-side routing
- **TanStack Query** 5.28 - Powerful async state management
- **ESLint** - Code quality and style

## Project Structure

```
src/
├── api/
│   └── client.ts           # Rick and Morty API client
├── components/
│   ├── CharacterCard.tsx   # Character card component
│   ├── ErrorBoundary.tsx   # Error boundary wrapper
│   ├── LoadingSpinner.tsx  # Loading indicator
│   ├── Pagination.tsx      # Pagination controls
│   ├── SearchBar.tsx       # Search input component
│   └── index.ts            # Component exports
├── hooks/
│   └── useQueries.ts       # TanStack Query custom hooks
├── pages/
│   ├── CharactersPage.tsx  # Characters listing page
│   └── CharacterDetailPage.tsx # Character details page
├── styles/
│   ├── App.css
│   ├── CharacterCard.css
│   ├── CharactersPage.css
│   ├── CharacterDetailPage.css
│   ├── ErrorBoundary.css
│   ├── LoadingSpinner.css
│   ├── Pagination.css
│   └── SearchBar.css
├── types/
│   └── index.ts            # TypeScript interfaces
├── utils/
│   └── helpers.ts          # Utility functions
├── App.tsx                 # Root app component
├── main.tsx                # Entry point
└── index.css              # Global styles
```

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm

### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd rick-and-morty-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173/`

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## API Integration

The application uses the [Rick and Morty API](https://rickandmortyapi.com/documentation/) - a free and open REST API.

### Key Endpoints Used:

- `GET /character` - Get all characters with pagination
- `GET /character/:id` - Get a specific character
- `GET /character/:ids` - Get multiple characters
- `GET /episode/:id` - Get episode details
- `GET /episode/:ids` - Get multiple episodes

## State Management

The application uses **TanStack Query** (React Query) for:

- Server state management
- Automatic caching and synchronization
- Loading, error, and success states
- Request deduplication
- Stale time configuration

### Example Hook Usage:

```typescript
const { data, isLoading, error } = useCharacters(page, filters);
```

## Code Quality & Architecture

### Best Practices Implemented:

✅ Component composition and reusability  
✅ Custom hooks for data fetching  
✅ Type-safe TypeScript throughout  
✅ Error boundaries for error handling  
✅ Proper separation of concerns  
✅ Clean and scalable folder structure  
✅ ESLint configuration for code consistency  
✅ Responsive CSS grid layouts

### Type Safety

All components and API responses are fully typed with TypeScript interfaces:

- `Character` - Character data structure
- `Episode` - Episode data structure
- `ApiResponse<T>` - Generic API response wrapper
- `PaginationInfo` - Pagination metadata
- `CharacterFilters` - Search/filter options

## Key Features

### Search Functionality

- Real-time character search by name
- Automatic API debouncing via React Query
- Clear button to reset search

### Pagination

- Navigate between pages of results
- Shows current page and total pages
- Disabled states for first/last pages

### Character Details

- High-quality character images
- Status indicators (Alive/Dead/Unknown)
- Origin and current location information
- Complete episode list with air dates
- Species and gender information

### Error Handling

- Error boundaries catch React errors
- API error messages displayed to user
- Graceful fallbacks for failed requests
- Retry functionality

## Performance Optimizations

- Stale time configuration to minimize API calls
- Garbage collection time for memory management
- Lazy loading of episode data
- Request caching via React Query
- Code splitting via Vite

## Responsive Design

The application is mobile-first and responsive:

- Desktop: 4-column grid layout
- Tablet: 2-column layout
- Mobile: Single column layout

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- [Rick and Morty API](https://rickandmortyapi.com/) - The API used
- [TanStack Query](https://tanstack.com/query/latest) - State management
- [React Router](https://reactrouter.com/) - Client-side routing
- [Vite](https://vitejs.dev/) - Build tool

## Contact

For questions or feedback, please open an issue in the repository.

---

**Happy Coding! 🚀**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
