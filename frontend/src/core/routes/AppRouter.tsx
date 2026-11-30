import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RegisterPage } from "../../features/auth/pages/RegisterPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
};
