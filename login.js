document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (email && senha) {
    alert("Login realizado com sucesso!");
  } else {
    alert("Por favor, preencha todos os campos.");
  }
});
