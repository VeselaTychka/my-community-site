// src/App.js
import React from 'react';
import './App.css';
import app, { auth, db, storage } from './firebase';

function App() {
  console.log('Firebase app:', app);
  console.log('Firebase auth:', auth);
  console.log('Firebase firestore (db):', db);
  console.log('Firebase storage:', storage);

  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>Тест: Firebase подключён</h1>
      <p>
        Откройте инструменты разработчика (F12) → Console, чтобы увидеть объекты
        Firebase (auth, db, storage).
      </p>
      <p>Если видите ошибки — скопируйте их и пришлите мне.</p>
    </div>
  );
}

export default App;
