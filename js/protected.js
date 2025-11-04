import { supabase } from "./supabaseClient.js";

const welcome = document.getElementById("welcome");
const btnLogout = document.getElementById("btn-logout");

async function checkSession() {
  const { data } = await supabase.auth.getSession();
  const session = data.session;

  if (!session) {
    window.location.href = "index.html";
    return;
  }

  const user = session.user;
  welcome.textContent = `Hola ${user.email} — ID: ${user.id}`;
}

checkSession();

btnLogout.addEventListener("click", async () => {
  await supabase.auth.signOut();
  window.location.href = "index.html";
});
