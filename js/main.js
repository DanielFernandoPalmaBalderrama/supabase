import { supabase } from "./supabaseClient.js";

const regForm = document.getElementById("register-form");
const logForm = document.getElementById("login-form");
const messageEl = document.getElementById("message");

function showMessage(text, type = "error") {
  messageEl.style.display = "block";
  messageEl.textContent = text;
  messageEl.className = type === "error" ? "msg error" : "msg success";
}

// Registro
regForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-pass").value;

  showMessage("Creando cuenta...", "success");

  const { error } = await supabase.auth.signUp({ email, password });
  if (error) return showMessage(error.message);

  showMessage("Registro exitoso. Revisa tu correo si se requiere confirmación.", "success");
});

// Login
logForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("log-email").value.trim();
  const password = document.getElementById("log-pass").value;

  showMessage("Iniciando sesión...", "success");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return showMessage(error.message);

  showMessage("Inicio correcto. Redirigiendo...", "success");
  setTimeout(() => (window.location.href = "protected.html"), 800);
});
