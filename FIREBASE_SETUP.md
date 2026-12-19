# Enable shared aspirant accounts

By default the planner stores everything in the current browser. To let two people
log in on different devices and see each other's progress, connect a free Firebase
project.

## 1. Create the project

1. Open https://console.firebase.google.com/ and choose **Add project**.
2. Name it (for example `pulse-plan`) and create it.
3. In the left menu go to **Build → Firestore Database → Create database**.
4. Choose **Start in test mode**, pick a region, and enable it.

## 2. Get your web config

1. Click the gear icon → **Project settings**.
2. Under **Your apps**, click the web app icon `</>` and register the app.
3. Copy the `firebaseConfig` object shown on screen.

## 3. Paste the config into `app.js`

Replace the placeholder values at the top of `app.js`:

```js
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID'
};
```

Then commit and push. Wait about a minute for GitHub Pages to rebuild.

## 4. Set permanent Firestore rules

Test mode rules expire after 30 days. In **Firestore Database → Rules**, publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /aspirants/{id} {
      allow read, write: if true;
    }
  }
}
```

## How accounts work after this

- A registration creates a document in the `aspirants` collection.
- Login looks up the exact name + secret from any device.
- Every task/checklist change is written to the cloud immediately.
- The Aspirants page refreshes automatically every 20 seconds and shows a
  subject-wise breakdown when you expand a row.

Note: these rules make the `aspirants` data publicly readable by anyone with the
rules endpoint. Secrets are stored as hashes, not plain text, but do not use this
prototype for genuinely sensitive information.
