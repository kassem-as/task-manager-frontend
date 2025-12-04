import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { ErrorResponse, LoginRequest } from "../types";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";
import { AxiosError } from "axios";

// ============================================
// VALIDATION SCHEMA mit Yup
// ============================================

const loginSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Username muss mindestens 3 Zeichen lang sein")
    .required("Username ist erforderlich"),
  password: Yup.string()
    .min(6, "Passwort muss mindestens 6 Zeichen lang sein")
    .required("Passwort is erforderlich"),
});

// ============================================
// LOGIN PAGE COMPONENT
// ============================================

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState<string>("");

  // Initial Values für Formik
  const initialValues: LoginRequest = {
    username: "",
    password: "",
  };

  // Submit Handler
  const handleSubmit = async (values: LoginRequest) => {
    try {
      setError("");
      await login(values);
      navigate("/tasks"); // Nach Login zu Tasks Page
    } catch (err) {
      // TypeScript-sichere Error Behandlung
      if (err instanceof AxiosError) {
        const errorData = err.response?.data as ErrorResponse;
        setError(errorData?.message || "Login fehlgeschlagen");
      } else {
        setError("Ein unerwarteter Fehler ist aufgetreten");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header*/}
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Task Manager
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Melde dich an um deine Tasks zu verwalten
          </p>
        </div>

        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="mt-8 space-y-6">
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              {/* Username Field */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700"
                >
                  Username
                </label>
                <Field
                  id="username"
                  name="username"
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Passwort
                </label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Wird geladen..." : "Anmelden"}
                </button>
              </div>

              {/* Register Link */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Noch kein Account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="font-medium text-primary-600 hover:text-primary-500"
                  >
                    Jetzt registrieren
                  </button>
                </p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
