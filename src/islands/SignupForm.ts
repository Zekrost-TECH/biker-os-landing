// ============================================================================
// SignupForm island — validación, Turnstile y envío del formulario /crear-club
// ============================================================================

import { html } from "@deijose/nix-js";

interface SignupFormProps {
  apiUrl: string;
  adminUrl: string;
  turnstileSiteKey: string;
}

function SignupForm({ apiUrl, adminUrl, turnstileSiteKey }: SignupFormProps) {
  const form = document.getElementById("signupForm") as HTMLFormElement | null;
  if (!form) return html``;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let turnstileToken: string | null = null;

  type FieldDef = {
    id: string;
    errorId: string;
    validators: ((value: string) => string | null)[];
  };

  const fields: FieldDef[] = [
    {
      id: "clubName",
      errorId: "err-clubName",
      validators: [
        (v) => (v.trim().length === 0 ? "Escribe el nombre de tu club." : null),
        (v) => (v.trim().length < 3 ? "El nombre del club debe tener al menos 3 caracteres." : null),
        (v) => (v.trim().length > 80 ? "El nombre no puede superar 80 caracteres." : null),
      ],
    },
    {
      id: "adminName",
      errorId: "err-adminName",
      validators: [
        (v) => (v.trim().length === 0 ? "Escribe tu nombre." : null),
        (v) => (v.trim().length < 2 ? "El nombre debe tener al menos 2 caracteres." : null),
        (v) => (v.trim().length > 120 ? "El nombre no puede superar 120 caracteres." : null),
      ],
    },
    {
      id: "email",
      errorId: "err-email",
      validators: [
        (v) => (v.trim().length === 0 ? "Escribe tu correo electrónico." : null),
        (v) => (!EMAIL_RE.test(v.trim()) ? "El correo no es válido (ej: capitan@club.co)." : null),
        (v) => (v.trim().length > 200 ? "El correo no puede superar 200 caracteres." : null),
      ],
    },
    {
      id: "password",
      errorId: "err-password",
      validators: [
        (v) => (v.length === 0 ? "Escribe una contraseña." : null),
        (v) => (v.length < 8 ? "La contraseña debe tener al menos 8 caracteres." : null),
        (v) => (v.length > 128 ? "La contraseña no puede superar 128 caracteres." : null),
      ],
    },
  ];

  function validateField(def: FieldDef, show: boolean): string | null {
    const input = document.getElementById(def.id) as HTMLInputElement | null;
    if (!input) return null;
    const errorEl = document.getElementById(def.errorId) as HTMLParagraphElement | null;
    const group = input.closest(".form-group") as HTMLElement | null;
    const error = def.validators.map((fn) => fn(input.value)).find((e) => e !== null) ?? null;

    if (error && show && errorEl && group) {
      errorEl.textContent = error;
      errorEl.hidden = false;
      group.classList.add("has-error");
    } else if (errorEl && group) {
      errorEl.hidden = true;
      group.classList.remove("has-error");
    }
    return error;
  }

  function validateAll(show: boolean): boolean {
    return fields.every((def) => validateField(def, show) === null);
  }

  function isFormValid(): boolean {
    const fieldsOk = validateAll(false);
    const turnstileOk = !turnstileSiteKey || turnstileToken !== null;
    return fieldsOk && turnstileOk;
  }

  function updateSubmitState() {
    const btn = document.getElementById("submitBtn") as HTMLButtonElement | null;
    if (btn) btn.disabled = !isFormValid();
  }

  function showServerError(message: string) {
    const el = document.getElementById("formError");
    if (el) {
      el.textContent = message;
      el.hidden = false;
    }
  }

  function clearServerError() {
    const el = document.getElementById("formError");
    if (el) el.hidden = true;
  }

  function setSubmitting(submitting: boolean) {
    const btn = document.getElementById("submitBtn") as HTMLButtonElement | null;
    if (!btn) return;
    btn.disabled = submitting;
    btn.textContent = submitting ? "Creando tu club..." : "Crear mi club gratis";
  }

  async function submit() {
    clearServerError();

    let firstInvalid: string | null = null;
    for (const def of fields) {
      if (validateField(def, true) !== null && !firstInvalid) firstInvalid = def.id;
    }
    if (firstInvalid) {
      (document.getElementById(firstInvalid) as HTMLInputElement | null)?.focus();
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      showServerError("Completa la verificación de seguridad antes de continuar.");
      return;
    }

    const clubName = (document.getElementById("clubName") as HTMLInputElement).value.trim();
    const city = (document.getElementById("city") as HTMLInputElement).value.trim();
    const adminName = (document.getElementById("adminName") as HTMLInputElement).value.trim();
    const email = (document.getElementById("email") as HTMLInputElement).value.trim();
    const password = (document.getElementById("password") as HTMLInputElement).value;

    setSubmitting(true);

    try {
      const registerRes = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: adminName,
          email,
          password,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const registerBody = await registerRes.json().catch(() => ({}));
      if (!registerRes.ok) {
        const msg =
          registerBody.statusCode === 409 || registerBody.message === "Ya existe una cuenta con este correo"
            ? "Ya existe una cuenta con este correo. Inicia sesión o usa otro."
            : registerBody.message || "No se pudo crear tu cuenta. Intenta de nuevo.";
        showServerError(msg);
        setSubmitting(false);
        updateSubmitState();
        return;
      }

      const accessToken = registerBody.access_token;

      const clubRes = await fetch(`${apiUrl}/clubs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ name: clubName, ...(city ? { city } : {}) }),
      });
      const clubBody = await clubRes.json().catch(() => ({}));
      if (!clubRes.ok) {
        const msg =
          clubBody.statusCode === 403
            ? "Ya tienes un club creado. Cada usuario administra un solo club."
            : clubBody.message || "No se pudo crear el club. Intenta de nuevo.";
        showServerError(msg);
        setSubmitting(false);
        updateSubmitState();
        return;
      }

      window.location.href = `${adminUrl}/login?welcome=1`;
    } catch {
      showServerError("Hubo un problema de conexión. Intenta de nuevo.");
      setSubmitting(false);
      updateSubmitState();
    }
  }

  // ── Wiring ──
  for (const def of fields) {
    const input = document.getElementById(def.id) as HTMLInputElement | null;
    input?.addEventListener("blur", () => {
      validateField(def, true);
      updateSubmitState();
    });
    input?.addEventListener("input", () => {
      const group = input.closest(".form-group") as HTMLElement | null;
      if (group?.classList.contains("has-error")) {
        validateField(def, true);
      } else {
        validateField(def, false);
      }
      updateSubmitState();
    });
  }
  const cityInput = document.getElementById("city") as HTMLInputElement | null;
  cityInput?.addEventListener("input", () => updateSubmitState());

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    void submit();
  });

  updateSubmitState();

  if (turnstileSiteKey) {
    const renderTurnstile = () => {
      const container = document.getElementById("turnstileContainer");
      if (!container || !(window as any).turnstile) return;
      (window as any).turnstile.render(container, {
        sitekey: turnstileSiteKey,
        theme: "dark",
        callback: (token: string) => {
          turnstileToken = token;
          clearServerError();
          updateSubmitState();
        },
        "expired-callback": () => {
          turnstileToken = null;
          updateSubmitState();
        },
        "error-callback": () => {
          turnstileToken = null;
          updateSubmitState();
        },
      });
    };

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad";
    (window as any).onTurnstileLoad = renderTurnstile;
    document.head.appendChild(script);
  }

  return html``;
}

export default SignupForm;