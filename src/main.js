// Import the createApp function from Vue. This is the entry point for creating a Vue application.
import { createApp } from 'vue';

// Import the root component of the application, named App.vue.
import App from './App.vue';

// Import the router instance from the router/index.js file.
import router from './router';

// CORRECTED IMPORT: Import the new global stylesheet.
import './assets/main.css';

// Create the Vue application instance, using the App component as the root.
const app = createApp(App);

// Tell the Vue application to use the router.
app.use(router);

// Mount the Vue application to the DOM element with the id 'app' in index.html.
app.mount('#app');
