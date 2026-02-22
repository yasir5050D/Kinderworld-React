import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { getApiErrorMessage } from './api/adminApi';
import { useAuthStore } from '../store/authStore';
import { useAdminLoginUiStore } from '../store/adminLoginUiStore';
import { useAdminUiStore } from '../store/adminUiStore';
import { showError } from './utils/alerts';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const form = useAdminLoginUiStore((state) => state.form);
  const isLoading = useAdminLoginUiStore((state) => state.isLoading);
  const showPassword = useAdminLoginUiStore((state) => state.showPassword);
  const setField = useAdminLoginUiStore((state) => state.setField);
  const setIsLoading = useAdminLoginUiStore((state) => state.setIsLoading);
  const toggleShowPassword = useAdminLoginUiStore((state) => state.toggleShowPassword);
  const reset = useAdminLoginUiStore((state) => state.reset);
  const [showValidation, setShowValidation] = useState(false);

  const redirectTo = location.state?.from || '/admin';
  const usernameHasError = showValidation && !form.username.trim();
  const passwordHasError = showValidation && !form.password.trim();

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function getFieldLabel(field) {
    const ariaLabel = field.getAttribute?.('aria-label');
    if (ariaLabel) {
      return ariaLabel.trim();
    }

    const closestLabel = field.closest?.('label');
    const labelText = closestLabel?.querySelector?.('span')?.textContent?.trim();
    if (labelText) {
      return labelText;
    }

    const nameAttr = field.getAttribute?.('name');
    if (nameAttr) {
      return nameAttr;
    }

    return 'This field';
  }

  function updateRequiredValidityMessage(field) {
    if (!field || typeof field.setCustomValidity !== 'function' || !field.validity) {
      return;
    }

    if (field.validity.valueMissing) {
      field.setCustomValidity(`${getFieldLabel(field)} is required.`);
      return;
    }

    field.setCustomValidity('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    if (!formElement.checkValidity()) {
      setShowValidation(true);
      const invalidFields = formElement.querySelectorAll(':invalid');
      invalidFields.forEach((field) => updateRequiredValidityMessage(field));
      formElement.reportValidity();
      return;
    }

    setIsLoading(true);

    try {
      await login({
        username: form.username.trim(),
        password: form.password,
      });

      reset();
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      await showError(getApiErrorMessage(requestError), 'Login Failed');
    } finally {
      setIsLoading(false);
    }
  }

  function handleInvalidCapture(event) {
    updateRequiredValidityMessage(event.target);
  }

  function handleFieldInput(event) {
    const field = event.target;
    if (typeof field.setCustomValidity === 'function') {
      field.setCustomValidity('');
    }
  }

  return (
    <div className={`flex min-h-screen items-center justify-center px-4 py-6 ${isDarkMode ? 'bg-slate-950' : 'bg-[#f2f2f4]'}`}>
      <div
        className={`w-full max-w-md rounded-3xl border p-6 shadow-sm sm:p-8 ${
          isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-[#f8f8f9]'
        }`}
      >
        <div className="mb-8 flex items-center justify-center gap-2.5" />

        <div className="mb-6 text-center">
          <h4 className={`font-maven-pro text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>Admin Login</h4>
        </div>

        <form
          className={`space-y-4 validation-form ${showValidation ? 'show-validation' : ''}`}
          onSubmit={handleSubmit}
          noValidate
          onInvalidCapture={handleInvalidCapture}
          onInputCapture={handleFieldInput}
          onChangeCapture={handleFieldInput}
        >
          <label className="block">
            <span className={`mb-1.5 block text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              Username
            </span>
            <div
              className={`flex items-center rounded-xl border px-3 ${
                usernameHasError
                  ? isDarkMode
                    ? 'border-rose-500 bg-slate-800'
                    : 'border-rose-500 bg-rose-50/40'
                  : isDarkMode
                    ? 'border-slate-600 bg-slate-800'
                    : 'border-slate-300 bg-white'
              }`}
            >
              <Mail size={16} className="text-slate-400" />
              <input
                type="text"
                className={`w-full bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-slate-400 ${
                  isDarkMode ? 'text-slate-100' : 'text-slate-700'
                }`}
                value={form.username}
                onChange={(event) => setField('username', event.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </label>

          <label className="block">
            <span className={`mb-1.5 block text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              Password
            </span>
            <div
              className={`flex items-center rounded-xl border px-3 ${
                passwordHasError
                  ? isDarkMode
                    ? 'border-rose-500 bg-slate-800'
                    : 'border-rose-500 bg-rose-50/40'
                  : isDarkMode
                    ? 'border-slate-600 bg-slate-800'
                    : 'border-slate-300 bg-white'
              }`}
            >
              <input
                type={showPassword ? 'text' : 'password'}
                className={`w-full bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-slate-400 ${
                  isDarkMode ? 'text-slate-100' : 'text-slate-700'
                }`}
                value={form.password}
                onChange={(event) => setField('password', event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                className={`rounded-full p-1 ${isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-slate-700'}`}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="mx-auto block min-w-40 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-700 px-8 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? 'Signing in...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
