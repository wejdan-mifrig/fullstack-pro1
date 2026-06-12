
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // ملف الستايل العام للموقع (تأكد من وجوده)

// ربط تطبيق الريأكت بعنصر الـ id="root" الموجود في ملف index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);