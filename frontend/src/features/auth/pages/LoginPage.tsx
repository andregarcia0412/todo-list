import { Box, Button, Typography } from "@mui/material";
import { useState, type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { useAuth } from "../../../core/hooks/useAuth";
import { Input } from "../../../shared/components/Input";
import { Hero } from "../components/Hero";
import { loginSchema, type LoginFormInput } from "../schema/auth.schema";

type LoginField = keyof LoginFormInput;
type FormErrors = Partial<Record<LoginField, string>>;

export const LoginPage = () => {
  const { login } = useAuth();

  const [form, setForm] = useState<LoginFormInput>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateField = (field: LoginField) => (value: string) => {
    setApiError(null);
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(null);

    const parsed = loginSchema.safeParse(form);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }

    setErrors({});
    try {
      setIsLoading(true);
      await login(parsed.data);
    } catch (err) {
      setApiError(
        getErrorMessage(err, {
          401: "Invalid email or password",
          403: "You don't have permission to access this page or perform this action. If you think this is a mistake, please contact your administrator or support.",
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        justifyContent: "space-around",
        gap: 16,
        px: 4,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.75,
            width: "100%",
            maxWidth: 400,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 26 }}>Sign in</Typography>
            <Typography color="secondary" sx={{ fontSize: 14 }}>
              Welcome back. Enter your details to continue.
            </Typography>
          </Box>

          <Box
            id="login-form"
            component="form"
            noValidate
            sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}
            onSubmit={handleSubmit}
          >
            <Input
              type="email"
              value={form.email}
              onChange={updateField("email")}
              error={errors.email}
              label="Email"
              placeholder="you@example.com"
              maxLength={255}
            />

            <Input
              type="password"
              value={form.password}
              onChange={updateField("password")}
              error={errors.password}
              label="Password"
              placeholder="••••••••"
              maxLength={72}
            />

            {apiError && (
              <Typography color="error" sx={{ fontSize: 14 }}>
                {apiError}
              </Typography>
            )}
          </Box>

          <Button
            type="submit"
            form="login-form"
            variant="outlined"
            color="primary"
            sx={{
              textTransform: "none",
              borderRadius: 2,
              py: 1.25,
              fontWeight: "medium",
              fontSize: 18,
            }}
            loading={isLoading}
          >
            Sign in
          </Button>

          <Typography color="secondary">
            Don't have an account?{" "}
            <Typography
              component={Link}
              color="primary"
              to="/register"
              sx={{
                fontWeight: "medium",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Create one
            </Typography>
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1, py: 2 }}>
        <Hero />
      </Box>
    </Box>
  );
};
