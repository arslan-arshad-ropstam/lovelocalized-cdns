importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js');

// Initialize the Firebase app in the service worker
firebase.initializeApp({
    apiKey: "AIzaSyBsRhN8DU4UbXJghAfjN0MgsZzXLzmJIbQ",
    authDomain: "luvocal-46a09.firebaseapp.com",
    projectId: "luvocal-46a09",
    storageBucket: "luvocal-46a09.firebasestorage.app",
    messagingSenderId: "27318113718",
    appId: "1:27318113718:web:2a5eea7118b3366db11d17"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.setBackgroundMessageHandler(function(payload) {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);

    // Customize notification here
    const notificationTitle = payload.data?.title || 'Background Message Title';
    const notificationOptions = {
        body: payload.data?.body || 'Background Message body',
        icon: payload.data?.icon || '/firebase-logo.png'
    };

    return self.registration.showNotification(notificationTitle, notificationOptions);
});
