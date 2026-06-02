console.log("O JavaScript está funcionando!");

document.getElementById("btnEntrar").addEventListener("click", function() {

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let msg = document.getElementById("mensagem");

    msg.style.color = "red";
    msg.textContent = "";

    if (email === "" || senha === "") {
        msg.textContent = "Preencha todos os campos";
        return;
    }

    if (!email.includes("@")) {
        msg.textContent = "Digite um email válido";
        return;
    }

    let usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));

    if (!usuarioSalvo) {
        msg.textContent = "Nenhum usuário cadastrado";
        return;
    }

    let emailCorreto = usuarioSalvo.email;
    let senhaCorreta = usuarioSalvo.senha;

    if (email === emailCorreto && senha === senhaCorreta) {

      localStorage.setItem("nomelogado", usuarioSalvo.nome);


        window.location.href = "bemvinda.html";

    } else {
        msg.textContent = "Email ou senha incorretos";
    }
});