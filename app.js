// Seletores
const form = document.getElementById("wa-form");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const resultInput = document.getElementById("result");
const btnCopy = document.getElementById("btn-copy");
const btnOpen = document.getElementById("btn-open");
const btnReset = document.getElementById("btn-reset");
const phoneError = document.getElementById("phone-error");
const previewDest = document.getElementById("preview-destination");
const previewMsg = document.getElementById("preview-message");

// Função para gerar link
function generateLink(phone, message) {
  // Remove caracteres que não sejam números
  const cleanPhone = phone.replace(/\D/g, "");
  if (cleanPhone.length < 10 || cleanPhone.length > 11) {
    return null; // número inválido
  }

  let url = `https://wa.me/55${cleanPhone}`;
  if (message) {
    url += `?text=${encodeURIComponent(message)}`;
  }
  return url;
}

// Evento do formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const phone = phoneInput.value.trim();
  const message = messageInput.value.trim();

  const link = generateLink(phone, message);

  if (!link) {
    phoneError.hidden = false;
    resultInput.value = "";
    btnCopy.disabled = true;
    btnOpen.setAttribute("aria-disabled", "true");
    btnOpen.href = "#";
    return;
  }

  phoneError.hidden = true;
  resultInput.value = link;
  previewDest.textContent = `+55 ${phone}`;
  previewMsg.textContent = message || "—";

  // Habilita botões
  btnCopy.disabled = false;
  btnOpen.removeAttribute("aria-disabled");
  btnOpen.href = link;
});

// Copiar para área de transferência
btnCopy.addEventListener("click", () => {
  if (!resultInput.value) return;
  navigator.clipboard.writeText(resultInput.value).then(() => {
    btnCopy.textContent = "Copiado!";
    setTimeout(() => (btnCopy.textContent = "Copiar"), 1500);
  });
});

// Resetar formulário
btnReset.addEventListener("click", () => {
  resultInput.value = "";
  previewDest.textContent = "—";
  previewMsg.textContent = "—";
  btnCopy.disabled = true;
  btnOpen.setAttribute("aria-disabled", "true");
  btnOpen.href = "#";
});
