import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LoginPage } from "../../features/auth/pages/LoginPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
};
