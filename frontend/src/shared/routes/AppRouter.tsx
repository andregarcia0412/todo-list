import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthPage } from "../../features/auth/pages/AuthPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
};
