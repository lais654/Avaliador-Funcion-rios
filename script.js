function Avaliarfuncionário(){
    let nome = (Number)document.getElementById("nome").value
    let anos = (Number)document.getElementById("anos").value
    let salario = (Number)document.getElementById("salário").value
    
    let nivel;
    let bonus; 
    let pagamento;
    if (anos < 2){
        nivel = "júnior";
    } 
    else if (Anos <= 5){
        nivel = "pleno";
    }
    else{
        nivel = "sênior"
    }
    // Verif salário
    if (salário > 2500){
        bonus = 300
    }
    else{
        bonus = 0;
    } 

    pagamento = salario + bonus 
    document.getElementById("Resultado").innerHTML = `<h2>Resultado</h2>
    <p>Funcionário ${nome}</p>
    <p>Nível ${nivel}</p>
    <p>Salário ${salario.toFixed(2)}</p>
    <p>Bônus ${bonus.toFixed(2)}</p>
    <p>Pagamento ${pagamento.toFixed(2)}</p>
    `
}