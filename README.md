# Budget-brain 
A mobile finance tracker built with react native expo with local storage.

## Overview
- Budget Brain is a personal finance tracking application built with React Native and Expo.

It helps users manage their money by tracking transactions across multiple wallets, setting weekly spending targets, and reviewing their spending history.

The application uses local storage to keep financial data on the user's device.

## Features

### Budgeting
- Setting a weekly spending target
- Editting targets
   
### Transactions
- Recording a transaction
- Viewing transaction history by date, wallet.

### Wallets
- Creating a wallet (e.g Airtel Money)
- Adding money to a wallet
- Transferring money between wallets.

### Reporting
- Weekly spending reports showing whether spending target was met or exceeded
- The amount by which spending exceeded the target

## Screenshots

![Home page](assets/screenshots/home1.jpg)

## Technologies

- React Native
- Expo
- SQLite

## Getting Started
```text
git clone 'https://github.com/polokera/budget-brain.git'
cd budget-brain
npm install
npx expo start
```

## Project Structure
```text
budget-brain/
├── assets/                  # App icons, images and visual assets
├── CustomModules/            # Shared logic, database and utility modules
├── MainScreens/
│   ├── HomeScreenComponents/
│   ├── InsightsComponents/
│   ├── SettingsComponents/
│   ├── TransactionsComponents/
│   └── WalletsComponents/
│                              # Main application screens and components
├── sqlStatements/             # SQL queries and database diagram
├── welcomeScreens/            # Onboarding and initial setup screens
├── App.js                     # Application entry point and navigation setup
├── app.json                   # Expo configuration
├── package.json               # Dependencies and scripts
└── README.md
```

## What I Learned

- Gained practical experience building a mobile application with React Native and Expo.
- Learned how to organize an application into reusable components and separate modules.
- Gained experience working with SQLite for local database storage and managing application data.
- Practiced writing SQL queries to retrieve, insert, and process financial data.
- Improved my understanding of application state, navigation, and data flow.
- Learned the importance of balancing functionality with maintainable code and a consistent user interface.

## Future Improvements

- Introduce an additional security layer, such as a PIN or biometric authentication.
- Improve the consistency of the user interface through reusable components and a more defined design system.
- Refine the application layout and visual hierarchy for a more polished user experience.
- Improve data protection and explore secure backup or recovery options.
