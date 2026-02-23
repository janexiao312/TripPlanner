# Trip Planner Web Demo

This is a web-based demo of the Trip Planner mobile app, allowing you to see the full user experience in your browser.

## How to Run

### Option 1: Simple HTTP Server (Recommended)
```bash
cd TripPlanner/web-demo
python3 -m http.server 8000
```

Then open your browser to: http://localhost:8000

### Option 2: Using Node.js
```bash
cd TripPlanner/web-demo
npx serve
```

### Option 3: Just Open the File
Simply double-click `index.html` to open it in your browser.

## Features Demonstrated

✅ **Multi-step Wizard Flow**
- 7 steps with progress indicator
- Destination, Hotel, Dates, Trip Type, Luggage, Preferences, Distance

✅ **Results Screen**
- Weather forecast display
- Tabbed interface (Packing List / Recommendations)
- Interactive packing list with checkboxes
- Restaurant and activity recommendations

✅ **Smart Features**
- Mock weather data generation
- Trip-type-specific packing suggestions
- Activity preference filtering
- Distance-based recommendations
- Local storage persistence (refresh the page to see saved data)

## User Flow

1. **Enter Destination**: Choose from Seattle, San Francisco, Chicago, or New York
2. **Hotel Address**: Enter where you're staying
3. **Travel Dates**: Select departure and return dates
4. **Trip Type**: Business, Group Leisure, Family Leisure, or Alone Leisure
5. **Luggage**: Carry-on or Checked
6. **Activity Preferences**: Select multiple interests
7. **Distance Preference**: Walking (20 min) or Driving
8. **View Results**: See weather, packing list, and recommendations

## Notes

- This is a mock/demo version - no real API calls are made
- Weather data is randomly generated
- Recommendations are filtered from pre-populated mock data
- Data persists in browser localStorage
- Click "Start New Trip" to reset and plan another trip
