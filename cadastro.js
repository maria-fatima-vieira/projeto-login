document.getElementById("btnCadastrar").addEventListener("click", function() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let msg = document.getElementById("mensagem");

    msg.style.color = "red";
    msg.texContent = "" ;

    if (nome ==="" || email ==="" || senha ==="") {
        msg.textContent = "preencha todos os campos";
        return;
    }

    if(!email.includes("@")) {
        msg.textContent = "Digite um email válido";
        return;
    }

    let usuario = {
        nome: nome,
        email: email,
        senha: senha
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    msg.style.color = "green";
    msg.textContent = "Cadastro realizado com sucesso!";
});