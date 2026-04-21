export const environment = {
  production: true,
  firebase: {
    apiKey: import.meta.env.NG_APP_FIREBASE_API_KEY,
    authDomain: 'dynamic-incubator-57ff9.firebaseapp.com',
    projectId: 'dynamic-incubator-57ff9',
    storageBucket: 'dynamic-incubator-57ff9.firebasestorage.app',
    messagingSenderId: '525122615713',
    appId: '1:525122615713:web:b370b34a501ece58c273e0',
  },
  firebaseLogs: {
    apiKey: import.meta.env.NG_APP_FIREBASE_LOGS_API_KEY,
    authDomain: 'dynamic-incubator-logs-3bf98.firebaseapp.com',
    projectId: 'dynamic-incubator-logs-3bf98',
    storageBucket: 'dynamic-incubator-logs-3bf98.firebasestorage.app',
    messagingSenderId: '210518583587',
    appId: '1:210518583587:web:9130e46cbe86fb54f50496',
  },
};
