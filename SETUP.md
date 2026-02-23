# Trip Planner Setup Instructions

## Prerequisites
- Node.js (v22.11.0 or higher)
- iOS: Xcode and CocoaPods
- Android: Android Studio and Android SDK

## Setup Steps

### 1. Install Dependencies
Dependencies are already installed. If you need to reinstall:
```bash
cd TripPlanner
npm install
```

### 2. Configure OpenWeatherMap API Key
1. Sign up for a free API key at https://openweathermap.org/api
2. Open `src/services/WeatherService.ts`
3. Replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key

### 3. iOS Setup
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### 4. Run the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

## Supported Cities
The app currently has mock recommendation data for:
- Seattle
- San Francisco
- Chicago
- New York

## Features
- Multi-step wizard for trip planning
- Real-time weather forecasts from OpenWeatherMap
- Smart packing list generation based on weather and trip type
- Restaurant and activity recommendations
- Offline support once trip data is loaded
- Editable packing lists with add/delete/check functionality

## Troubleshooting

### Metro Bundler Issues
If you encounter bundler issues, try:
```bash
npm start -- --reset-cache
```

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

## Project Structure
```
TripPlanner/
├── src/
│   ├── components/
│   │   ├── wizard/          # Wizard step components
│   │   └── results/         # Results screen components
│   ├── screens/             # Main screen components
│   ├── services/            # Business logic and API services
│   ├── data/                # Mock data
│   └── types/               # TypeScript type definitions
├── App.tsx                  # Main app component
└── package.json
```
