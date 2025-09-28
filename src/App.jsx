// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// استيراد الصفحات
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import SearchUsersPage from "./pages/SearchUsersPage";
import ChatListPage from "./pages/ChatListPage";
import ChatPage from "./pages/ChatPage"; // ✅ إضافة صفحة الشات

function App() {
  const token = localStorage.getItem("token"); // التوكن لتحديد إذا المستخدم مسجل دخول

  return (
    <Router>
      <Routes>

        {/* صفحات عامة */}
        <Route
          path="/login"
          element={!token ? <LoginPage /> : <Navigate to="/profile" />}
        />
        <Route
          path="/register"
          element={!token ? <RegisterPage /> : <Navigate to="/profile" />}
        />

        {/* صفحات محمية */}
        <Route
          path="/profile"
          element={token ? <ProfilePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/search"
          element={token ? <SearchUsersPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/chats"
          element={token ? <ChatListPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/chat/:chatId" // ✅ صفحة محادثة فردية
          element={token ? <ChatPage /> : <Navigate to="/login" />}
        />

        {/* الصفحة الرئيسية أو أي مسار غير موجود */}
        <Route
          path="*"
          element={<Navigate to={token ? "/profile" : "/login"} />}
        />

      </Routes>
    </Router>
  );
}

export default App;
