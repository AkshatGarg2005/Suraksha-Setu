# Suraksha-Setu

**Emergency Response Coordination Platform**

Suraksha-Setu is a comprehensive emergency response platform that facilitates real-time communication and coordination between emergency responders and command centers during crisis situations.

## Features

- **Dual Interface System**
  - **Responder Dashboard**: For field responders to report situations, request resources, and communicate
  - **Command Center**: For emergency officials to manage incidents, allocate resources, and coordinate responses

- **Real-time Communication**
  - Live messaging system between responders and command
  - Situation reporting with status updates
  - Resource request management

- **Interactive Mapping**
  - Geographic visualization of incidents and responders
  - Location-based emergency coordination
  - Real-time position tracking

- **Role-Based Access Control**
  - Secure authentication with Firebase
  - Separate interfaces for responders and officials
  - Protected routes based on user roles

- **Resource Management**
  - Request and track emergency resources
  - Categorized resource types (medical, shelter, food, etc.)
  - Priority-based allocation system

## Tech Stack

- **Frontend**: React 19, Material-UI
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Mapping**: React Leaflet
- **Routing**: React Router v7
- **Styling**: Material-UI + Custom CSS

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Yarn package manager
- Firebase project with Auth and Firestore enabled

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   yarn install
   ```

3. Configure Firebase:
   - Create a `.env.local` file in the root directory
   - Add your Firebase configuration variables

4. Start the development server:
   ```bash
   yarn start
   ```

The app will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `yarn start`
Runs the app in development mode with hot reloading.

### `yarn test`
Launches the test runner in interactive watch mode.

### `yarn build`
Builds the app for production to the `build` folder.

### `yarn eject`
**Note: This is irreversible!** Ejects from Create React App for full configuration control.

## Project Structure

```
src/
├── auth/           # Authentication context and role management
├── components/     # Reusable UI components
├── pages/          # Main application pages
├── state/          # Global state management
└── styles.css      # Global styles
```

## User Roles

- **Responders**: Field personnel who report incidents and request resources
- **Officials**: Command center staff who manage and coordinate emergency response

## Contributing

1. Follow the existing code style and patterns
2. Use Material-UI components for consistency
3. Ensure proper error handling and loading states
4. Test role-based access controls

## Deployment

The app can be deployed to any static hosting service. Build the production version with `yarn build` and deploy the contents of the `build` folder.

## License

Private project - all rights reserved.
