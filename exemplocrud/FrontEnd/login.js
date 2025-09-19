const API_URL = "http://localhost:8080/login"; //endpoint de login no spring boot
document.getElementById(loginForm).onsubmit = assync function (event){
    event.preventDefault();

    const email = document.getElemntById("email").value;
    const senha = document.getElementById("password").value;

    try{
        const response = await fetch(API_URL, {
            method: "POST";
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, senha})
        }
    };

    const msg = await response.text();
    if(response.ok){
        alert("Login realizado com sucesso!");
        sesssionStorage.setItem("usuarioLogado", msg);
        window.location.href = "index.html";
    }else{
        document.getElementById("loginError").style.display = "block";
    }
}catch(error){
    console.error("Erro ao conectar com o servidor:", error);
    document.getElementById("loginError").style.display = "block";
}
};