import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../hooks/useAuth";
import type { ErrorResponse, RegisterRequest } from "../types";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

// ============================================
// VALIDATION SCHEMA
// ============================================

const registerSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Username muss mindestens 3 Zeichen lang sein")
    .max(20, "Username darf maximal 20 Zeichen lang sein")
    .required("Username ist erforderlich"),
  email: Yup.string()
    .email("Ungültige Email-Adresse")
    .required("Email ist erforderlich"),
  password: Yup.string()
    .min(6, "Passwort muss mindestens 6 Zeichen lang sein")
    .required("Passwort ist erforderlich"),
});

// ============================================
// REGISTER PAGE COMPONENT
// ============================================

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [error, setError] = useState<string>("");

  const initialValues: RegisterRequest = {
    username: "",
    email: "",
    password: "",
  };

  const handleSubmit = async (values: RegisterRequest) => {
    try {
      setError("");
      await register(values);
      toast.success("Account erfolgreich erstellt!");
      navigate("/tasks");
    } catch (err) {
      // TypeScript-sichere Error Behandlung
      if (err instanceof AxiosError) {
        const errorData = err.response?.data as ErrorResponse;
        const message = errorData?.message || "Registrierung fehlgeschlagen";
        setError(message);
        toast.error(message);
      } else {
        setError("Ein unerwarteter Fehler ist aufgetreten");
        toast.error("Ein unerwarteter Fehler ist aufgetreten");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Account erstellen
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Registriere dich um loszulegen
          </p>
        </div>

        {/* Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={registerSchema}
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

              {/* Username */}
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

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              {/* Password */}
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
                  {isSubmitting ? "Wird erstellt..." : "Registrieren"}
                </button>
              </div>

              {/* Login Link */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Bereits ein Account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="font-medium text-primary-600 hover:text-primary-500"
                  >
                    Jetzt anmelden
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
