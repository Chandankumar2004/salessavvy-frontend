import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './Routes';
import { NotificationProvider } from './components/Notification';
import './assets/styles.css';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <AppRoutes />
      </Router>
    </NotificationProvider>
  );
}

export default App;
