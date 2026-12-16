# ReactKitchen

A mobile recipe app built with Expo and React Native. Browse meals by category, read full recipes, and save your favourites.

## Features

- **Home**: add and remove a personal list of items (e.g. a shopping list).
- **Categories**: browse meal categories in a grid, then open a category to see its meals.
- **Meal details**: ingredients, preparation steps, dietary info, duration, complexity and affordability.
- **Favourites**: star any meal (from the list or the detail screen) and find it under Profile → My Favourites.
- **Profile**: shows how many meals you've saved and links to your favourites.

## Tech stack

- [Expo](https://expo.dev) SDK 58 / React Native 0.88 / React 19
- [React Navigation](https://reactnavigation.org) (bottom tabs + native stacks)
- `expo-linear-gradient`, `@expo/vector-icons`, `react-native-safe-area-context`
- React Context for favourites state

## Getting started

```bash
npm install
npx expo start
```

Then press `a` (Android), `i` (iOS), or `w` (web), or scan the QR code with Expo Go.

| Script            | Description                    |
| ----------------- | ------------------------------ |
| `npm start`       | Start the Expo dev server      |
| `npm run android` | Start and open on Android      |
| `npm run ios`     | Start and open on iOS          |
| `npm run web`     | Start and open in the browser  |

## Project structure

```
App.js                     App root: providers + navigation container
navigation/
  BottomTabNavigator.js    Home / Categories / Recipes / Profile tabs
  CategoryStackNavigator.js  Categories → Meals → Meal detail
  ProfileStackNavigator.js   Profile → Favourites → Meal detail
  stackScreenOptions.js    Shared header styling
screens/                   Screen components
components/                Reusable UI (MealItem, MealList, FavouriteButton, EmptyState, ...)
store/context/             Favourites context provider
hooks/useFavourites.js     Hook wrapping the favourites context
constants/colors.js        Shared color palette
data/dummy-data.js         Categories and meals
model/                     Category and Meal classes
```

## How favourites work

`FavouriteContextProvider` (in `store/context/favourite-meal-context.js`) wraps the app and holds a list of favourite meal IDs. Components read and update it through the `useFavourites()` hook, which exposes `ids`, `isFavourite(id)`, `addFavourite(id)`, `removeFavourite(id)` and `toggleFavourite(id)`.

Favourites are stored in memory only, so they reset when the app restarts.

## Roadmap

- Persist favourites (e.g. with AsyncStorage)
- Build out the Recipes tab
