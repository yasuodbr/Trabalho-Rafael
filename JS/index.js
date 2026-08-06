function verificarCondicaoIf() {
    recebPrimNum = 5; recebSegNum = 5;
    if (recebPrimNum === recebSegNum) {
        alert("Os números são iguais.");
    }
    else {
        alert("Os números são diferentes.");
    }
}
function verificarCondicaoIfvdois() {
    if (recebPrimNum === recebSegNum) {
        alert("Os números são iguais.");
    }
    else {
        alert("Os números são diferentes.");
    }
}
function verificarCondicaoIfvtres() {
    var recebPrimNumVTres = 5;
    var recebNumVTres = 5;
}
if (recebPrimNumVTres === recebSegNumVTres) {
    alert("Os números são iguais");
}
else {
    alert("Os números são diferentes.");
}

function verificarCondicaoIfvquatro()
{
    if(recebPrimNumVTres === recebSegNumVTres)
    {
        alert("Os números são iguais.");
    }
    else
    {
        alert("Os números são diferentes.");
    }
}
function verificarCondicaoIf()
{
    var recebPrimNum = 5;
    var recebSegNum = "5";

    var recebPrimNumConv = parseInt(recebPrimNum);
    var recebSegNumConv = parseInt(recebSegNum);

    if(recebPrimNumConv === recebPrimNumConv)
    {
        alert("Os numeros são iguais.");

    }
    else
    {
        alert("Os números são diferentes.");
    }
}

function verificarCondicaoIf()
{
    var recebPrimNum = 3.14;
    var recebSegNum = 3;
    
    var recebPrimNumConv = parseFloat(recebPrimNum);
    var recebSegNumConv = parseFloat(recebSegNumConv);

}
function verificarCondicaoIf()
{
    var recebPrimNum = 3.14;
    var recebSegNum = 3;

    var recebPrimNumConv = recebPrimNum.toString();
    var recebSegNumConv = recebSegNum.toString();
}

function receberidade(){
    var idade = prompt('Digite a primeira idade')

    alert("A idade digitada foi:" + idade);
}

function imparPar(){
    var num = parseInt(prompt("digite um número"));

    var resto = 10/2;
    
    if(resto == 0)
    {
        alert("O número é par.");

    }
    else
    {
        alert("O número é impar.");
    }
}