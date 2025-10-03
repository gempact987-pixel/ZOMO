import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyADKcatpe10_JpphhJTQ_5hWHLtK2bB4PU",
  authDomain: "zomoggy.firebaseapp.com",
  projectId: "zomoggy",
  storageBucket: "zomoggy.firebasestorage.app",
  messagingSenderId: "750616556259",
  appId: "1:750616556259:web:78a700fd68600cce354bd6",
  measurementId: "G-Q668S3CLBX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
export { analytics };