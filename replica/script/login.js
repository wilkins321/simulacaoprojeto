function login(){
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if(usuario === "daxcode" && senha ==="21012026"){
      window.location.href = "/cadastroususario.html";
    }
      
      else{
        document.getElementById("erro").style.display = "block";
      }

    }