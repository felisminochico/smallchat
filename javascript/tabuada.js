//Variaveis
const iconMenu = window.document.querySelector("#icon-menu");
const caixaNavegacao = window.document.querySelector("#caixa-navegacao");
const navegacao = window.document.querySelector("#navegacao");
const mensagemComeco = window.document.querySelector("p#mensagem-comeco");
const sectionMensagens = window.document.querySelector("section#section-mensagens");
const mensagemIA = window.document.querySelector("div.mensagem-IA");
const sectionRespostas = window.document.querySelector("section#section-respostas");
const inputRespostas = window.document.querySelector("input#numero");
const botaoResponder = window.document.querySelector("button#botao-responder");
const verificarRespostas = [null, false, false, false, false];
const arrayMensagensComeco = ["Qual é a tabuada que desejas ver?", "Diga pra mim qual é a tabuada que farei pra você.", "Qual é a tabuada que queres que eu calcule?", "Vamos fazer qual tabuada?", "Qual é a tabuada que está na tua mente?"];

// let botaoDivisao = window.document.getElementsByTagName('button')[0];
// let botaoMultiplicacao = window.document.getElementsByTagName('button')[1];
// let botaoSoma = window.document.getElementsByTagName('button')[2];
// let botaoSubtracao = window.document.getElementsByTagName('button')[3];
// let resultadoTabuada = window.document.getElementById('resultado');
// let numeroTabuada = window.document.querySelector('input#numero');
// let inicioContagem = window.document.getElementsByName('inicio')[0];
// let fimContagem = window.document.getElementById('fim');
// let resultadoFinal = 0;

//Inicializando a mensagem de começo da Tabuada
mensagemComeco.innerHTML = arrayMensagensComeco[Number(Math.floor(Math.random() * arrayMensagensComeco.length))] + "\u{1F607}";

//Verificação das Respostas do Usuário
function respostaUsuario(textoUsuario, posicaoResposta){
    const mensagemUsuario = window.document.createElement("div");
    mensagemUsuario.setAttribute("id", "mensagem-usuario");
    const paragrafo = window.document.createElement("p");
    paragrafo.innerHTML = textoUsuario;
    mensagemUsuario.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemUsuario);

    verificarRespostas[posicaoResposta] = true;
}

function respostaIA(textoIA){
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    paragrafo.innerHTML = textoIA;
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
}

//Eventos
function fecharMenuSmartPhone(){
    caixaNavegacao.style.animation = "caixaNavegacao 0.4s forwards";
    caixaNavegacao.style.animationDirection = "reverse";
    navegacao.style.animation = "fecharMenu 0.4s forwards";
    setTimeout(function(){
        caixaNavegacao.style.display = "none";
    }, 100);
}

window.addEventListener("resize", function(){
    if(window.document.body.offsetWidth <= 700){
        fecharMenuSmartPhone();
    }
})

iconMenu.addEventListener("click", function(){
    caixaNavegacao.style.display = "block";
    caixaNavegacao.style.animation = "caixaNavegacao 0.4s forwards";
    navegacao.style.animation = "abrirMenu 0.4s forwards";
});

caixaNavegacao.addEventListener("click", function(event){
    fecharMenuSmartPhone();
});

navegacao.addEventListener("click", function(event){
    alert("Clicaste na Caixa Filho.");
    event.stopImmediatePropagation();
});

botaoResponder.addEventListener("click", function(event){
    try{
        if(/[^0-9]/.test(inputRespostas.value)){
            throw new Error("Tem diferente.");
        }

        if(verificarRespostas[1] === false){
            respostaUsuario(("Faça pra mim a tabauada de " + Number(inputRespostas.value)), Number(1));
            setTimeout(function(){
                respostaIA("OK, Felismino! Farei pra você a Tabua de " + Number(inputRespostas.value));
            }, 2000)
        }else if(verificarRespostas[2] === false){
            respostaUsuario(("Quero que faças uma tabuada de Multiplicação para uma melhor experiência"), Number(2));
            respostaIA("Por onde é que você deseja que eu multiplique?");
        }
    }catch(erro){
        console.log("ERRO: " + erro);
    }
});

// botaoDivisao.addEventListener('click', divisao)
// botaoMultiplicacao.addEventListener('click', multiplicacao)
// botaoSoma.addEventListener('click', soma)
// botaoSubtracao.addEventListener('click', subtracao)

// numeroTabuada.addEventListener('input', digitar)
// inicioContagem.addEventListener('input', digitar)
// fimContagem.addEventListener('input', digitar)

//Funções de eventos
// function divisao(){ 
//     let n = Number(numeroTabuada.value);
//     let i = Number(inicioContagem.value);
//     let f = Number(fimContagem.value);

//     if(i < f){
//         resultadoTabuada.innerHTML = 'Calculando... <br>';
//         for(let c = i; c <= f; c++){
//             resultadoFinal = n / c;
//             resultadoTabuada.innerHTML += `${n} / ${c} = ${resultadoFinal.toFixed(6).replace('.', ',')} <br >`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Termiado.`
//     }else if(i > f){
//         resultadoTabuada.innerHTML = 'Calculando... <br>';
//         for(let c = i; c >= f; c--){
//             resultadoFinal = n / c;
//             resultadoTabuada.innerHTML += `${n} / ${c} = ${resultadoFinal.toFixed(6).replace('.', ',')} <br>`;
//         }
//         resultadoTabuada.innerHTML += 'Cálculo Terminado.'
//     }else if(i == f){
//         resultadoTabuada.innerHTML = `Os valores dos campos Início da Contagem e Fim da Contagem são iguais. Diferencie-os.`;
//     }
    
// }

// function multiplicacao(){
//     if(Number(inicioContagem.value) < Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = 'Calculando... <br>';
//         for(let c = Number(inicioContagem.value); c <= Number(fimContagem.value); c++){
//             resultadoFinal = Number(numeroTabuada.value) * c;
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} x ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado.`;
//     }else if(Number(inicioContagem.value) > Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = `Calculando... <br>`;
//         for(let c = Number(inicioContagem.value); c >= Number(fimContagem.value); c--){
//             resultadoFinal = Number(numeroTabuada.value) * c;
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} x ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado.`;
//     }else if(Number(inicioContagem.value) == Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = 'Os valores dos campos Início da Contagem e Fim da Contagem são iguais. Diferencie-os.'
//     }
// }

// function soma(){
//     if(Number(inicioContagem.value) < Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = `Calculando... <br>`;
//         for(let c = Number(inicioContagem.value); c <= Number(fimContagem.value); c++){
//             resultadoFinal = Number(numeroTabuada.value) + c;
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} + ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado...`;
//     }else if(Number(inicioContagem.value) > Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = `Calculando... <br>`;
//         for(let c = Number(inicioContagem.value); c >= Number(fimContagem.value); c--){
//             resultadoFinal = Number(numeroTabuada.value) + c;
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} + ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado.`;
//     }else if(Number(inicioContagem.value) == Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = `Os valores dos campos Início da Contagem e Fim da Contagem são iguais. Diferencie-os.`;
//     }
// }

// function subtracao(){
//     if(Number(inicioContagem.value) < Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = 'Calculando... <br>'
//         for(let c = Number(inicioContagem.value); c <= Number(fimContagem.value); c++){
//             resultadoFinal = Number(numeroTabuada.value) - c;
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} - ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado.`;
//     }else if(Number(inicioContagem.value) > Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = 'Calculando... <br>';
//         for(let c = Number(inicioContagem.value); c >= Number(fimContagem.value); c--){
//             resultadoFinal = Number(numeroTabuada.value) - c
//             resultadoTabuada.innerHTML += `${Number(numeroTabuada.value)} - ${c} = ${resultadoFinal} <br>`;
//         }
//         resultadoTabuada.innerHTML += `Cálculo Terminado.`;
//     }else if(Number(inicioContagem.value) == Number(fimContagem.value)){
//         resultadoTabuada.innerHTML = `Os valores dos campos Início da Contagem e Fim da Contagem são iguais. Diferencie-os`;
//     }
// }

// function digitar(){
//     if((numeroTabuada.value.length > 0 && inicioContagem.value.length > 0) && (fimContagem.value.length > 0)){
//         botaoDivisao.disabled = false
//         botaoMultiplicacao.disabled = false
//         botaoSoma.disabled = false
//         botaoSubtracao.disabled = false
//         botaoDivisao.style.backgroundColor = '#021c53'
//         botaoDivisao.style.color = 'white'
//         botaoMultiplicacao.style.backgroundColor = '#021c53'
//         botaoMultiplicacao.style.color = 'white'
//         botaoSoma.style.backgroundColor = '#021c53'
//         botaoSoma.style.color = 'white'
//         botaoSubtracao.style.backgroundColor = '#021c53'
//         botaoSubtracao.style.color = 'white'
//         botaoDivisao.style.cursor = 'pointer';
//         botaoMultiplicacao.style.cursor = 'pointer'
//         botaoSoma.style.cursor = 'pointer'
//         botaoSubtracao.style.cursor = 'pointer'
//     }else{
//         botaoDivisao.disabled = true
//         botaoMultiplicacao.disabled = true
//         botaoSoma.disabled = true
//         botaoSubtracao.disabled = true
//         botaoDivisao.style.backgroundColor = '#0748e081'
//         botaoDivisao.style.color = 'rgba(0, 0, 0, 0.473)'
//         botaoMultiplicacao.style.backgroundColor = '#0748e081'
//         botaoMultiplicacao.style.color = 'rgba(0, 0, 0, 0.473)'
//         botaoSoma.style.backgroundColor = '#0748e081'
//         botaoSoma.style.color = 'rgba(0, 0, 0, 0.473)'
//         botaoSubtracao.style.backgroundColor = '#0748e081'
//         botaoSubtracao.style.color = 'rgba(0, 0, 0, 0.473)'
//         botaoDivisao.style.cursor = 'auto';
//         botaoMultiplicacao.style.cursor = 'auto'
//         botaoSoma.style.cursor = 'auto'
//         botaoSubtracao.style.cursor = 'auto'
//     }
// }