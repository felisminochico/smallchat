//Variaveis e constantes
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
const valoresInformados = {numero: 1, operador: 1, inicio: 1, fim: 2};

//Arrays de Mensagens
const usuarioNumeroTabuada = ["Quero que faças pra mim a tabuada de ", "Eu desejo que faças a tabuada de ", "Quero ver a tabuada de ", "Me mostre a tabuada de "];
const usuarioOperador = ["Faça com o operador de ", "Faça a Tabuada de ", "Eu escolho o operador de "];
const usuarioComecar = ["Quero que comeces de ", "Comece apartir de "];
const usuarioTerminar = ["Quero que termines em ", "Termine em "];
const IANumeroTabuada = ["Qual é a tabuada que desejas ver?", "Diga pra mim qual é a tabuada que farei pra você.", "Qual é a tabuada que queres que eu calcule?", "Vamos fazer qual tabuada?", "Qual é a tabuada que está na tua mente?"];
const IAOperador = ["Qual dessas opções desejas?", "Escolha o operador da Tabuada!", "Me diz qual o operador."];
const IAComecar = ["Por onde comecarei a ", "Qual é o numero que comecarei a "];
const IATerminar = ["Por onde terminarei de ", "Qual é o último númro que terminarei de "];
const textoOpcoesOperadores = "<br> <strong>[1]</strong> Multiplicação <br> <strong>[2]</strong> Subtração <br> <strong>[3]</strong> Divisão <br> <strong>[4]</strong> Adição";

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
mensagemComeco.innerHTML = IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}";

//Verificação das Respostas do Usuário junto com o da IA
function respostaUsuario(textoUsuario){
    const mensagemUsuario = window.document.createElement("div");
    mensagemUsuario.setAttribute("class", "mensagem-usuario");
    const paragrafo = window.document.createElement("p");
    paragrafo.innerHTML = textoUsuario;
    mensagemUsuario.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemUsuario);
}

function respostaIA(textoIA){
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    paragrafo.innerHTML = textoIA;
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
}

function respostaIACerta(textoIA, posicao){
    respostaIA(textoIA);
    verificarRespostas[Number(posicao)] = true;    
}

function respostaIAErro(textoIA){
    respostaIA(textoIA);
}

function mostrarTabuada(resultados){
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
    let vetor = [];
    let interval;

    switch (resultados.operador){
        case 1:
            if(resultados.inicio < resultados.fim){
                for(let c = resultados.inicio; c <= resultados.fim; c++){
                    paragrafo.innerHTML += `${resultados.numero} x ${c} = ${(resultados.numero * c)}`;
                }

                // Aqui vai o código para exibir a Tabuada com a animação do texto como a IA
            }else if(resultados.inicio > resultados.fim){

            }
            break;

        case 2:
            paragrafo.innerHTML = "O Operador da Tabuada é Subtração";
            break;

        case 3:
            paragrafo.innerHTML = "O Operador da Tabuada é Multiplicação";
            break;

        case 4:
            paragrafo.innerHTML = "O Operador da Tabuada é Divisão";
            break;

        default:
            paragrafo.innerHTML = "Não existe nenhum operador escolhido.";
    }
}

//Eventos do DOM e funções
function fecharMenuSmartPhone(){
    caixaNavegacao.style.animation = "caixaNavegacao 0.4s forwards";
    caixaNavegacao.style.animationDirection = "reverse";
    navegacao.style.animation = "fecharMenu 0.4s forwards";
    setTimeout(function(){
        caixaNavegacao.style.display = "none";
    }, 100);
}

window.addEventListener("resize", function(){
    if(window.document.body.offsetWidth >= 700){
        fecharMenuSmartPhone();
    }
});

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
        if(verificarRespostas[1] === false){
            respostaUsuario((usuarioNumeroTabuada[Number(Math.floor(Math.random() * usuarioNumeroTabuada.length))] + inputRespostas.value));

            if(/[^\d+]/.test(inputRespostas.value)){
                throw new Error(`Não é possível mostrar a Tabuada do valor <strong>${inputRespostas.value}</strong>. Por favor, informe um número que seja válido.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso calcular uma Tabuada sem que digites o número da Tabuada que será mostrada pra você.");
            }

        }else if(verificarRespostas[2] === false){
            if(/^[1-4]$/.test(inputRespostas.value) === false){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Operador"));
                throw new Error(`O valor <strong>${inputRespostas.value}</strong> não é válido para escolha de um Operador. Por favor, informe um número válido.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas não existe uma Tabuada sem um operador. Por favor, digite um número referente a um operador existente.");
            }

            if(inputRespostas.value == 1){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Multiplicação"));
            }else if(inputRespostas.value == 2){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Subtração"));
            }else if(inputRespostas.value == 3){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Divisão"));
            }else if(inputRespostas.value == 4){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Adição"));
            }

        }else if(verificarRespostas[3] === false){
            respostaUsuario((usuarioComecar[Number(Math.floor(Math.random() * usuarioComecar.length))] + inputRespostas.value));

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não é possível começar apartir do valor <strong>${inputRespostas.value}</strong>. Por favor, informe um valor válido.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso te mostrar uma Tabuada sem antes digitares um número por onde começará o cálculo da Tabuada que você deseja ver.");
            }

        }else if(verificarRespostas[4] === false){
            respostaUsuario((usuarioTerminar[Number(Math.floor(Math.random() * usuarioTerminar.length))] + inputRespostas.value))

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não é possível terminar no valor <strong>${inputRespostas.value}</strong>. Porr favor, informe um valor que sejá válido pra terminar.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso te mostrar uma Tabuada sem antes digitares um número por onde será terminado o cálculo da Tabuada que você deseja ver.");
            }else if(valoresInformados.inicio == inputRespostas.value){
                throw new Error(`O valor <strong>${inputRespostas.value}</strong> não pode ser o último número, porque já foi definido como primeiro.`);
            }

        }

        if(verificarRespostas[1] === false){
            valoresInformados.numero = Number(inputRespostas.value);
            respostaIACerta((IAOperador[Number(Math.floor(Math.random() * IAOperador.length))] + textoOpcoesOperadores), 1);
        }else if(verificarRespostas[2] === false){
            valoresInformados.operador = Number(inputRespostas.value);
            respostaIACerta("Por onde desejas que eu comece?", 2);
        }else if(verificarRespostas[3] === false){
            valoresInformados.inicio = Number(inputRespostas.value);
            respostaIACerta("Por onde desejas que eu termine?", 3);
        }else if(verificarRespostas[4] === false){
            valoresInformados.fim = Number(inputRespostas.value);
            respostaIACerta("Ok, farei a tua tabuada!", 4);
            mostrarTabuada(valoresInformados);
            console.log(valoresInformados);
        }
    }catch(erro){
        respostaIAErro(erro);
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