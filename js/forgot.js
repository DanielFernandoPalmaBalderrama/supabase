import { supabase } from './supabaseClient.js';

const form = document.getElementById('forgot-form');
const msg = document.getElementById('msg');

function showMessage(text, success = false) {
  msg.style.display = 'block';
  msg.textContent = text;
  msg.className = success ? 'msg success' : 'msg error';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();

  showMessage('Enviando correo de recuperación...');

  // Llamada a Supabase para enviar el email
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset.html`, 
  });

  if (error) {
    showMessage('Error: ' + error.message);
  } else {
    showMessage('✅ Correo enviado. Revisa tu bandeja de entrada.', true);
  }
});
