# MovieBox - React Native Movie Browser

A beginner-friendly React Native app demonstrating core concepts: navigation, API integration, Redux state management, local persistence, and infinite scrolling.

## 📱 Features

- **Browse Popular Movies**: Infinite scrolling list of trending movies from TMDB
- **Search Movies**: Real-time search with debounced input
- **Movie Details**: Full information including poster, overview, ratings
- **Favorites**: Add/remove favorites with local persistence (survives app restart)
- **App Lifecycle Awareness**: Monitors and logs app state changes (foreground/background)

## 🛠️ Technologies Used

- **React Native CLI** (JavaScript - no TypeScript)
- **Redux Toolkit** - State management
- **Redux Persist** + AsyncStorage - Local data persistence
- **React Navigation** - Stack navigation
- **TMDB API** - Movie data source
- **Fetch API** - Network requests

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16+)
- React Native development environment setup for iOS/Android
- TMDB API key (free from https://www.themoviedb.org/settings/api)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Install iOS pods** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Add your TMDB API key**:
   - Open `src/api/tmdb.js`
   - Replace `'paste-real-key-here'` with your actual API key:
     ```javascript
     const API_KEY = 'd20355efe5f346e047952e49f9a8153e';
     ```

4. **Run the app**:
   ```bash
   # iOS
   npx react-native run-ios

   # Android
   npx react-native run-android
   ```

## 📂 Project Structure

```
MovieBox/
├── src/
│   ├── api/
│   │   └── tmdb.js                  # API functions for TMDB
│   ├── components/
│   │   ├── MovieCard.js             # Reusable movie item component
│   │   └── LoadingErrorView.js     # Loading/error state component
│   ├── navigation/
│   │   └── AppNavigator.js         # Stack navigator setup
│   ├── redux/
│   │   ├── moviesSlice.js          # Redux slice (actions + reducers)
│   │   └── store.js                # Redux store + persist config
│   ├── screens/
│   │   ├── HomeScreen.js           # Main screen (popular + search)
│   │   ├── MovieDetailScreen.js    # Movie details
│   │   └── FavoritesScreen.js      # Saved favorites
│   └── App.js                       # Root app component
├── App.js                           # Entry point
└── README.md
```

## 🎯 Key Decisions & Implementation Details

### 1. **State Management**
- Used Redux Toolkit for cleaner, less boilerplate code
- Separated concerns: popular movies, search results, and favorites in one slice
- Only favorites are persisted to AsyncStorage (not the entire movie list)

### 2. **Infinite Scrolling**
- FlatList's `onEndReached` with 0.5 threshold (triggers at 50% from bottom)
- Separate pagination for popular movies and search results
- Loading indicator shown at list footer during fetch

### 3. **Search Implementation**
- 500ms debounce to avoid API spam while user types
- Clears results when search is cleared
- Resets to page 1 on new search query

### 4. **Data Persistence**
- Redux Persist saves favorites to AsyncStorage
- Favorites survive app kill/restart
- Popular movies are NOT persisted (fetched fresh on app start)

### 5. **App Lifecycle**
- AppState listener in src/App.js logs state changes
- Demonstrates awareness of foreground/background transitions
- Could be extended to refresh data on foreground or pause tasks on background

### 6. **UI/UX Decisions**
- Dark theme (black background, Netflix-inspired red accent)
- Heart icon (🤍/❤️) for favorites toggle
- Loading states for better UX
- Empty states with helpful messages
- No external UI libraries (only core React Native components)

## 🔧 Possible Improvements

1. **Add Error Retry**: Button to retry failed API calls
2. **Pagination Indicator**: Show "Page X of Y" in UI
3. **Movie Genres**: Filter by genre using TMDB genre endpoints
4. **Offline Mode**: Cache popular movies for offline viewing
5. **Pull to Refresh**: Swipe down to reload
6. **Animations**: Add smooth transitions between screens
7. **Unit Tests**: Add Jest tests for Redux logic and components
8. **Skeleton Loading**: Show placeholder cards while loading

## 📝 Notes for Interviewers

- **Clean Code**: Consistent formatting, meaningful variable names, helpful comments
- **JavaScript**: Pure JavaScript implementation (no TypeScript)
- **Best Practices**: Proper use of hooks (useEffect, useCallback)
- **Error Handling**: All API calls wrapped in try-catch
- **Scalability**: Easy to add more screens or features (e.g., trending, top-rated)

## 📄 License

This is a demo project for educational/interview purposes.

## 🙋‍♂️ Questions?

Built as a job assignment demonstrating React Native fundamentals. Feel free to reach out with questions!

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
