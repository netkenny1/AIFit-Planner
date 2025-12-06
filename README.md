# AIFit Planner

A comprehensive fitness planning app with AI-powered features and a rich social layer for accountability and motivation.

## Features

### Core Workout Features
- AI body analysis from images
- AI workout plan generation
- Calendar and reminders for training splits
- Per exercise logging of sets, reps, and weight
- AI chat assistant coach
- Gym lookup and plan adaptation
- HIIT sessions and timers
- Evidence-based training tips

### Social Features
- Social feed focused on workouts and progress
- Friend connections and friend requests
- Share workout sessions and progress photos
- React to posts with emoji reactions
- Send encouragement nudges to friends
- Accountability alerts for missed sessions
- Social discovery of exercises and routines

### Device Integration
- Apple Health integration
- Google Fit integration
- WHOOP and other tracker support

## Tech Stack

- **React Native** with Expo
- **TypeScript**
- **React Navigation** (Bottom Tabs + Stack)
- **Zustand** for state management
- **AsyncStorage** for local persistence
- **Expo Image Picker** for photos
- **Expo Notifications** for push notifications

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npx expo start
```

3. Run on iOS or Android:
```bash
npx expo start --ios
# or
npx expo start --android
```

## Project Structure

```
src/
  components/
    Social/          # Social feed components
    Profile/         # Profile components
  screens/           # All app screens
  store/             # Zustand stores
  services/          # API and service layers
  types/             # TypeScript type definitions
  navigation/        # Navigation configuration
```

## Design System

- **Background**: Pure black (#000000)
- **Cards**: Dark gray (#101010, #111111)
- **Accent**: Cyan (#00FFC3)
- **Typography**: System fonts with clear hierarchy
- **Style**: Minimalist, flat design with rounded corners

## Backend Integration

All services include TODO comments for backend integration. The app is structured to work with REST APIs:

- `socialService.ts` - Social feed, friends, posts
- `nudgeService.ts` - Nudge and accountability system
- `deviceIntegrationService.ts` - Health device connections
- `workoutStore.ts` - Workout plan and session management

Set `EXPO_PUBLIC_API_URL` environment variable to point to your backend API.

## Notes

- The app uses mock data structures and stubs for backend calls
- Real backend integration requires implementing the API endpoints
- Device integrations (Apple Health, Google Fit) require additional setup
- Push notifications need proper configuration in app.json

## License

Private project
