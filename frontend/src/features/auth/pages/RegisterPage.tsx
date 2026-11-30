import { Box, Button, Stack, Typography } from "@mui/material";
import { useState, type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Input } from "../../../shared/components/Input";
import { registerSchema, type RegisterFormInput } from "../schema/auth.schema";

type RegisterField = keyof RegisterFormInput;
type FormErrors = Partial<Record<RegisterField, string>>;

export const RegisterPage = () => {
  const [form, setForm] = useState<RegisterFormInput>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = (field: RegisterField) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = registerSchema.safeParse(form);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      });
      return;
    }

    setErrors({});
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          gap: 2.75,
          padding: 24,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: 26 }}>Create your account</Typography>
          <Typography color="secondary" sx={{ fontSize: 14 }}>
            Organize your work in lists, each with its own board
          </Typography>
        </Box>

        <Box
          id="register-form"
          component="form"
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}
          onSubmit={handleSubmit}
        >
          <Input
            value={form.name}
            onChange={updateField("name")}
            error={errors.name}
            label="Name"
            placeholder="Your name"
            maxLength={100}
          />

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

          <Input
            type="password"
            value={form.confirmPassword}
            onChange={updateField("confirmPassword")}
            error={errors.confirmPassword}
            label="Password confirmation"
            placeholder="••••••••"
            maxLength={72}
          />
        </Box>

        <Button
          type="submit"
          form="register-form"
          variant="outlined"
          color="primary"
          sx={{ textTransform: "none", borderRadius: 2, py: 1.25 }}
        >
          <Typography
            color="primary"
            sx={{ fontWeight: "medium", fontSize: 18 }}
          >
            Create account
          </Typography>
        </Button>

        <Typography color="secondary">
          Already have an account?{" "}
          <Typography
            component={Link}
            color="primary"
            to="/login"
            sx={{
              fontWeight: "medium",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Sign in
          </Typography>
        </Typography>
      </Box>

      <Stack sx={{ flex: 1 }}></Stack>
    </Box>
  );
};
