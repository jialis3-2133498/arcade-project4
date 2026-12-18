# Jiali and Jeremy's Arcade

A web arcade built with Svelte 5, SvelteKit 3, and TypeScript for CS5610 Web Development — Project 4: Game Night.

This project extends the previous arcade by introducing The Mind, a cooperative real-time multiplayer card game powered by WebSocket communication. It also retains Multiplayer Battleship from Project 3, 2048 from Project 2, and the mini crossword puzzle from Project 1.

The application supports user authentication, multiplayer game rooms, real-time game state synchronization, private player information, reconnection handling, and persistent completed game records.

## Live Deployment

- Frontend: [Arcade](https://cs5610-project4-arcade.onrender.com)
- Backend API: [Arcade API](https://cs5610-project4-arcade-api.onrender.com)

The frontend and backend are designed to be deployed as separate Render Web Services. Free instances may take additional time to start after a period of inactivity.

## Features

### The Mind

- Cooperative real-time multiplayer gameplay for two to four players.
- Five levels with an increasing number of cards dealt to each player.
- Randomly distributed unique cards numbered from 1 to 100.
- Players work together to play cards in ascending order without communicating their private card information.
- Shared lives based on the number of participating players.
- Automatic level progression, victory detection, and game-over detection.
- Game room creation, joining, and sharing through room URLs.
- Real-time game state synchronization through WebSocket connections.
- Server-side validation of player actions and game rules.
- Private player hands that are not exposed to other players.
- Real-time player connection status.
- A 60-second reconnection window for disconnected players during active games.
- Gameplay pauses while a player is disconnected.
- Automatic game abandonment when a disconnected player fails to return within the reconnection window.
- Server-side Ping/Pong heartbeat mechanism for detecting unresponsive connections.
- Persistent completed game records stored in MongoDB.
- Completed game history retrieval after backend restarts.
- A completed game view displaying the result, final level, remaining lives, completion time, and participating players.

### Multiplayer Battleship

- Two-player Battleship games with 10 × 10 boards.
- Random placement of five ships for each player.
- A game lobby displaying waiting games and active games belonging to the current user.
- Game creation, joining, and resuming.
- Turn-based gameplay with server-side shot validation.
- Visual indicators for ships, hits, misses, and sunk ships.
- Hidden opponent ship positions until they are hit.
- Automatic winner detection when all opposing ships are sunk.
- Persistent game state stored in MongoDB.
- Manual game refresh and automatic polling every 15 seconds in the game room.
- Keyboard-accessible board cells and descriptive accessible labels.

### 2048

- A 4 × 4 game board with directional tile movement and merging.
- Keyboard arrow controls and on-screen directional buttons for touch devices.
- Score tracking and a best score saved in browser local storage.
- Random tile spawning after valid moves.
- A New Game button to restart the game.
- Win detection at 2048, with an option to continue playing.
- Game-over detection when no valid moves remain.

### Mini Crossword Puzzle

- A crossword puzzle migrated from Project 1 into Svelte.
- Interactive letter-entry cells with Across and Down clues.
- A Clear button to reset the puzzle.
- Responsive layout for mobile and desktop screens.

### Website

- Home, Crossword, About, Contact, 2048, Battleship, and The Mind pages.
- User registration, login, and logout.
- Automatic login following successful registration.
- Shared navigation, layout, and button components.
- Responsive layouts for different screen sizes.
- Accessibility features, including keyboard interaction, visible focus indicators, accessible labels, and textual game status information.

## Technologies

### Frontend

- Svelte 5
- SvelteKit 3
- TypeScript
- HTML and CSS
- Vite
- SvelteKit Node Adapter
- Browser WebSocket API

### Backend

- Node.js
- TypeScript
- Hono
- ws
- MongoDB Atlas
- bcrypt
- Database-backed session authentication
- Signed, short-lived WebSocket authentication tickets

### Development and Deployment

- npm
- Git and GitHub
- Prettier
- ESLint
- TypeScript Compiler
- Svelte Check
- Chrome DevTools
- Chrome Lighthouse
- Render

## Application Architecture

The application consists of three repositories:

| Repository | Responsibility |
| --- | --- |
| arcade-project4 | SvelteKit frontend, server-side HTTP communication, and browser WebSocket communication |
| arcade-api-project4 | REST API, authentication, WebSocket server, authoritative multiplayer game state, and database persistence |
| arcade-core-project4 | Shared game logic and TypeScript type definitions for 2048, Battleship, and The Mind |

### HTTP Communication

The browser communicates with the SvelteKit application through HTTP requests. SvelteKit server-side functions communicate with the Hono REST API for authentication, room creation, room membership, Battleship gameplay, and completed game history retrieval.

The backend communicates with MongoDB Atlas to manage user accounts, authentication sessions, Battleship game state, and completed The Mind game records.

### WebSocket Communication

Unlike Battleship, which primarily uses HTTP requests and polling, The Mind requires real-time communication between players.

The browser establishes a direct WebSocket connection to the backend after obtaining a signed, short-lived authentication ticket through a SvelteKit server endpoint.

The communication architecture is:

```text
Browser
   |
   | HTTP
   v
SvelteKit Server
   |
   | REST API
   v
Hono Backend -------- MongoDB Atlas
   ^
   |
   | WebSocket
   |
Browser
```

The frontend sends player actions through WebSocket messages and receives personalized game state updates from the backend.

The backend remains authoritative over game rules, player actions, private hands, level progression, and game completion. The frontend renders the game state received from the backend.

### Authentication and Security

- Passwords are hashed using bcrypt.
- Authentication uses database-backed sessions and HTTP-only cookies.
- WebSocket connections are authenticated using signed, short-lived tickets.
- WebSocket messages are validated at runtime by the backend.
- Player actions are validated against the current authoritative game state.
- Each player receives a personalized game state containing only their own private hand.
- Completed game records are accessible only to participating players.

### TypeScript and Shared Message Types

The frontend and backend import shared game state definitions and WebSocket message types from the arcade-core npm package.

Discriminated unions define the supported client-to-server and server-to-client message structures.

TypeScript provides compile-time type checking across repositories. Because TypeScript does not provide runtime validation, the backend separately validates incoming WebSocket messages before processing them.

## Related Repositories

- [Arcade Frontend](https://github.com/jialis3-2133498/arcade-project4)
- [Arcade API](https://github.com/jialis3-2133498/arcade-api-project4)
- [Arcade Core](https://github.com/jialis3-2133498/arcade-core-project4)

## npm Package

The shared game logic and TypeScript definitions are provided by the separately published npm package:

[@jialisheng/arcade-core](https://www.npmjs.com/package/@jialisheng/arcade-core)

Version: `0.3.0`

The package provides:

- Core functions for 2048 tile movement, merging, scoring, and tile spawning.
- Battleship functions for board creation, random ship placement, shot validation, board updates, and game completion detection.
- The Mind game logic, including card dealing, card validation, level progression, and game completion.
- Shared TypeScript definitions for game states, players, and WebSocket messages.
- Generated TypeScript declaration files for package consumers.

Separating game logic and shared types from the frontend and backend makes the application easier to test, maintain, and reuse.

## Installation and Local Development

### Prerequisites

- Node.js 24
- npm
- A running Arcade API instance

### Installation

Clone the repository:

```bash
git clone https://github.com/jialis3-2133498/arcade-project4.git
cd arcade-project4
```

Install dependencies:

```bash
npm ci
```

Create a local `.env` file with the following environment variables:

```text
API_BASE_URL=http://localhost:3000
SOCKET_URL=ws://localhost:3000/ws
```

Follow the Arcade API repository's README to configure MongoDB, authentication settings, and the backend server.

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Testing and Building

### Svelte Diagnostics

```bash
npm run check
```

### TypeScript Type Checking

```bash
npx tsc --noEmit
```

### Production Build

```bash
npm run build
```

### Run the Production Build Locally

```bash
PORT=4173 ORIGIN=http://localhost:4173 node --env-file=.env build
```

### Automated Testing

The shared game logic and backend services are tested separately in the arcade-core and arcade-api repositories.

- Arcade Core: 85 passing unit tests.
- Arcade API: 12 passing unit tests.

### Functional Testing

The following functionality was tested during local development:

- User registration, login, and logout.
- Game room creation and joining.
- Joining a room through its direct URL.
- Multiplayer gameplay and level progression.
- Player connection status updates.
- Player disconnection and reconnection.
- Game abandonment after a reconnection timeout.
- Game completion and MongoDB persistence.
- Completed game retrieval after restarting the backend.
- Completed game history display in the frontend.
- WebSocket heartbeat detection of an unresponsive client.

Frontend Svelte diagnostics, TypeScript type checking, and production builds were also performed during development.

### Production Testing

Both the frontend and backend were deployed to Render and tested in the production environment. The following functionality was verified:

- User authentication
- Multiplayer room creation and joining
- Room isolation
- Real-time gameplay and state synchronization
- Hidden information protection
- Player disconnection, reconnection, and timeout handling
- Completed game persistence and history retrieval
- Regression testing for 2048, Battleship, and Crossword

## Deployment

The frontend and backend are configured to run as separate Render Web Services.

The frontend uses `@sveltejs/adapter-node` to generate a Node.js server.

### Frontend Build Command

```bash
npm ci --include=dev && npm run build
```

### Frontend Start Command

```bash
node build
```

### Required Frontend Environment Variables

| Variable | Description |
| --- | --- |
| `API_BASE_URL` | HTTP or HTTPS URL of the backend API |
| `SOCKET_URL` | WebSocket URL of the backend WebSocket endpoint |
| `ORIGIN` | URL of the deployed frontend |

Production WebSocket connections should use the secure `wss://` protocol.

Database credentials and WebSocket ticket signing secrets are configured separately in the backend environment and are not stored in the frontend repository.

## Project Structure

The following tree shows the main frontend directories and files:
## Project Structure

```text
src/
├── lib/
│   ├── assets/
│   │   └── favicon.svg
│   ├── components/
│   │   ├── BattleshipBoard.svelte
│   │   ├── Button.svelte
│   │   ├── GameBoard.svelte
│   │   ├── GameControls.svelte
│   │   ├── Navbar.svelte
│   │   ├── ScoreBoard.svelte
│   │   ├── Tile.svelte
│   │   └── mind/
│   │       ├── GameStatus.svelte
│   │       ├── Hand.svelte
│   │       └── PlayerList.svelte
│   ├── mock/
│   │   └── mindState.ts
│   ├── state/
│   │   └── gameStats.svelte.ts
│   └── index.ts
├── routes/
│   ├── 2048/
│   │   ├── +page.svelte
│   │   └── +page.ts
│   ├── about/
│   │   └── +page.svelte
│   ├── contact/
│   │   └── +page.svelte
│   ├── crossword/
│   │   └── +page.svelte
│   ├── games/
│   │   ├── battleship/
│   │   │   ├── [game_id]/
│   │   │   │   ├── +page.server.ts
│   │   │   │   └── +page.svelte
│   │   │   ├── +page.server.ts
│   │   │   └── +page.svelte
│   │   └── the-mind/
│   │       ├── [game_id]/
│   │       │   ├── join/
│   │       │   │   └── +server.ts
│   │       │   ├── +page.server.ts
│   │       │   └── +page.svelte
│   │       ├── +page.server.ts
│   │       └── +page.svelte
│   ├── login/
│   │   ├── +page.server.ts
│   │   └── +page.svelte
│   ├── logout/
│   │   └── +server.ts
│   ├── register/
│   │   ├── +page.server.ts
│   │   └── +page.svelte
│   ├── socket-ticket/
│   │   └── +server.ts
│   ├── +layout.server.ts
│   ├── +layout.svelte
│   ├── +layout.ts
│   └── +page.svelte
├── app.css
├── app.d.ts
├── app.html
├── env.ts
└── hooks.server.ts
```

## Accessibility and Responsive Design

The website supports keyboard navigation and responsive layouts across mobile, tablet, and desktop screen sizes.

### Responsive Design

The frontend was manually tested at a viewport width of 320px using Chrome DevTools.

The tested layouts included:

- Homepage game cards.
- Navigation bar and footer.
- Battleship game boards.
- The Mind waiting room.
- The Mind active game room.
- The Mind finished game state.

The Mind was also tested at Level 5, where each player initially holds five cards. The cards wrap into multiple rows on narrow screens without requiring horizontal scrolling.

### Keyboard Accessibility

The Mind supports keyboard navigation through its interactive controls, including room creation, room joining, starting a game, playing cards, leaving a room, and returning to the lobby.

Visible focus indicators allow keyboard users to identify the currently focused interactive element.

### Visual Accessibility

Game information is communicated through text, symbols, and visual indicators rather than relying exclusively on color.

The Mind displays player connection status, card counts, current level, remaining lives, and game results using text.

Color contrast was reviewed against the 4.5:1 requirement for normal text. Identified contrast issues in the Battleship and The Mind lobby welcome cards were corrected.

### Lighthouse Accessibility Testing

The following scores were recorded during local testing:

| Page | Accessibility Score |
| --- | --- |
| The Mind Lobby | 100/100 |
| The Mind Game Room | 95/100 |

Both scores exceed the required minimum accessibility score of 80.

The game room's missing document title identified by Lighthouse was subsequently corrected.

## Connection Handling and Persistence

The backend uses WebSocket Ping/Pong heartbeat messages to detect unresponsive connections.

When a player disconnects during an active game, the remaining players receive an updated connection status. Gameplay pauses while the disconnected player has an opportunity to reconnect.

If the player reconnects within 60 seconds, the backend restores their current personalized game state, including their private hand.

If the reconnection window expires, the game is abandoned.

Active The Mind game states are maintained in backend memory. Completed game records are persisted in MongoDB and can be retrieved through the original game room URL after a backend restart.

## Known Limitations

- Active The Mind games are stored in memory and do not survive backend restarts.
- Completed game records are written asynchronously. An abrupt server shutdown before a database write completes may prevent the record from being saved.
- Players must return to the game room within the reconnection window to resume an interrupted game.

## Authors

- Jiali Sheng
- Jeremy Spicehandler

CS5610 — Web Development, Fall 2026