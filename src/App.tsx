// App.tsx
import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { ConfigProvider } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/auth/LoginPage";

function App() {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#3b82f6",
            borderRadius: 8,
            fontFamily:
              '"Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          },
        }}
      >
        <Router>
          <Routes>
            <Route path="*" element={<LoginPage />} />
          </Routes>
        </Router>
      </ConfigProvider>
    </Provider>
  );
}

export default App;
