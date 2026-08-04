function validar(){

    let nome = document.getElementById("nome").value;
    let nota = document.getElementById("nota").value;

    if(nome.trim() == ""){
        alert("Digite seu nome.");
        return false;
    }

    if(nota == ""){
        alert("Escolha uma nota.");
        return false;
    }

    alert("Obrigado pela sua avaliação!");

    return true;
}