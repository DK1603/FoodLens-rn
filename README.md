# FoodLens

An AI-based app offering dietary guidance for international users in Korea. FoodLens helps foreign users navigate Korean cuisine by providing intelligent food analysis, allergen detection, and personalized dietary recommendations.

## Key Features

### 1. Allergen Detection
- Advanced AI-powered ingredient analysis
- Real-time allergen identification
- Safety alerts for common allergens

### 2. Multilingual Support
- Korean to English translation
- Support for multiple languages
- Cultural context explanations

### 3. Smart Food Recommendations
- Personalized dietary guidance
- Halal, vegan, and vegetarian analysis
- Nutritional information and recommendations

## App Screenshots

### Landing Page
![Landing Page](screenshots/landing-page.png)

*Welcome screen with app introduction and quick access to main features*

### Dietary Profile Setup
![Dietary Profile](screenshots/dietary-profile.png)

*Personalized dietary preferences and restrictions configuration*

### Food Scanning
![Food Scanning](screenshots/scanning-food.png)

*Camera interface for scanning food items and labels*

### Analysis Results
![Analysis Results](screenshots/analysis-result.png)

*Detailed analysis showing halal status, vegan compatibility, and allergen information*

## Tech Stack

- **Frontend**: React Native + Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **Styling**: TailwindCSS (via NativeWind)
- **Camera**: Expo Camera
- **AI/ML**: OCR and image recognition APIs
- **Translation**: Multi-language support
- **Backend**: Firebase (for future implementation)

## Core Capabilities

- **AI-Powered Analysis**: Advanced machine learning for ingredient recognition
- **Real-time Translation**: Instant Korean to English translation
- **Dietary Compliance**: Halal, vegan, vegetarian, and allergen detection
- **Cultural Context**: Understanding of Korean food culture and ingredients
- **Personalized Profiles**: Custom dietary preferences and restrictions

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on iOS/Android:
```bash
npm run ios
# or
npm run android
```

## Project Structure

- `/screens` - Main application screens
- `/components` - Reusable UI components
- `/contexts` - React Context for state management
- `/utils` - Utility functions and API calls
- `/assets` - Images and icons

## Development Roadmap

- [ ] **AI Integration**: Implement advanced OCR and image recognition APIs
- [ ] **Translation Service**: Multi-language support with cultural context
- [ ] **Authentication**: Firebase user management and profile sync
- [ ] **Smart Analysis**: Enhanced ingredient analysis with dietary compliance
- [ ] **Offline Support**: Local database for offline food analysis
- [ ] **History & Analytics**: Comprehensive scan history and dietary insights
- [ ] **Community Features**: User reviews and food recommendations
- [ ] **Restaurant Integration**: Partner with local restaurants for menu data

