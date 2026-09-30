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
const textoOpcoesOperadores = "[1] Multiplicação [2] Subtração [3] Divisão [4] Adição";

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

async function respostaIA(textoIA){
    let vetor = [];
    let c = 0;
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
    vetor = textoIA.split(vetor);
    
    const promise = new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            paragrafo.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Terminado a Promise!");
            }
        }, 30);
    });

    let resultado = await promise;
    console.log(resultado);
    verificarBotaoResponder();
}

function respostaIACerta(textoIA, posicao){
    verificarRespostas[Number(posicao)] = true;
    respostaIA(textoIA);    
}

function respostaIAErro(textoIA){
    respostaIA(textoIA);
}

function verificarBotaoResponder(){
    if(botaoResponder.disabled === true){
        botaoResponder.disabled = false;
        botaoResponder.style.cursor = "pointer";
    }else if(botaoResponder.disabled === false){
        botaoResponder.disabled = true;
        botaoResponder.style.cursor = "auto";
    }
}

function respostaIAOperadores(paragrafo, opcoes, contador){
    let vetor = [];
    let c = 0;
    vetor = opcoes[contador].split(vetor);
    const span = window.document.createElement("span");
    paragrafo.appendChild(span);

    return new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            span.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Contador: ", contador);
            }
    }, 30);
    });
}

async function iniciarRespostaIAOperadores(paragrafo, opcoes, contador){
    if(contador == opcoes.length){
        verificarBotaoResponder();
        console.log("Terminado de mostrar as opções da Tabuada!");
        return;
    }

    try{
        let resultado = await respostaIAOperadores(paragrafo, opcoes, contador);
        console.log(resultado);
        contador++;
        iniciarRespostaIAOperadores(paragrafo, opcoes, contador);
    }catch(erro){
        console.error("ERRO: ", erro.message);
    }
}

async function chamarRespostaIAOperadores(posicao){
    verificarRespostas[posicao] = true;
    let vetor = [];
    let contador = 0;
    let c = 0;
    let opcoes = ["[1] Multiplicação", "[2] Subtração", "[3] Divisão", "[4] Adição"];
    let texto = IAOperador[Number(Math.floor(Math.random() * IAOperador.length))];
    vetor = texto.split(vetor);
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
    const span = window.document.createElement("span");
    paragrafo.appendChild(span);

    let promise = new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            span.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Já está resolvido");
            }
        }, 30);
    });

    let resultado = await promise;
    console.log(resultado);
    iniciarRespostaIAOperadores(paragrafo, opcoes, contador);
}

//Esta é a Função principal da Tabuada que faz o cálculo geral e insere os valores no corpo da mensagem
function tabuada(paragrafo, numero, inicio, operador){
    let vetor = [];
    let contador = 0;
    const span = window.document.createElement("span");
    paragrafo.appendChild(span);

    return new Promise(function(resolve, reject){
        switch (operador){
            case 1:
                span.innerHTML = `${numero} x ${inicio} = ${numero * inicio}`;
                break;

            case 2:
                span.innerHTML = `${numero} - ${inicio} = ${numero - inicio}`;
                break;

            case 3:
                span.innerHTML = `${numero} / ${inicio} = ${numero / inicio}`;
                break;

            case 4:
                span.innerHTML = `${numero} + ${inicio} = ${numero + inicio}`;
                break;
        }

        vetor = span.innerHTML.split(vetor);
        span.innerHTML = "";

        let interval = setInterval(function(){
        span.innerHTML += vetor[contador];
        contador++;
            if(contador == vetor.length){
                clearInterval(interval);
                resolve("Linha Resolvida");
            }
        }, 30);
    });
}

//Esta é a função que muda os valores da posição do vetor de respostas
function reiniciarVerificarRespostas(vetor){
    for(let c = 1; c < vetor.length; c++){
        vetor[c] = false;
    }
}

async function teste(paragrafo, vetor){
    let c = 0;
    const span = window.document.createElement("span");
    paragrafo.appendChild(span);

    return new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            span.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Terminado a Promise da Tabuada");
            }
        }, 30);
    })
}

//Esta é a Função que inicia a Tabuada e para quando ela termina
async function iniciarTabuada(paragrafo, resultados, ordem, vetor){
    if(ordem === true){
        if(resultados.inicio > resultados.fim){
            console.log("Tabuada Terminada!");
            reiniciarVerificarRespostas(verificarRespostas);
            console.log(verificarRespostas);
            let resultado = await teste(paragrafo, vetor);
            console.log(resultado);
            respostaIA(IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}");
            return;
        }
    }

    if(ordem === false){
        if(resultados.inicio < resultados.fim){
            console.log("Tabuada terminada!");
            reiniciarVerificarRespostas(verificarRespostas);
            console.log(verificarRespostas);
            let resultado = await teste(paragrafo, vetor);
            console.log(resultado);
            respostaIA(IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}");
            return;
        }
    }

    try{
        let resposta = await tabuada(paragrafo, resultados.numero, resultados.inicio, resultados.operador);
        console.log(resposta);
        resultados.inicio = ordem === true ? resultados.inicio + 1 : resultados.inicio - 1;
        iniciarTabuada(paragrafo, resultados, ordem, vetor);

    }catch(erro){
        console.error("Algo inesperado: " + erro.message);
    }    
}

//Esta é a Função que cria o corpo da mensagem da Tabuada
async function chamarTabuada(resultados, ordem){
    botaoResponder.disabled = true;
    botaoResponder.style.cursor = "auto";
    let vetor = [];
    let c = 0;
    let texto = `Ok, farei uma Tabuada de ${resultados.numero} começando o cálculo em ${resultados.inicio} e terminando em ${resultados.fim}`;
    vetor = texto.split(vetor);
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    sectionMensagens.appendChild(mensagemIA);
    mensagemIA.appendChild(paragrafo);
    const span = window.document.createElement("span");
    paragrafo.appendChild(span);

    let promise = new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            span.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Terminado a Promise da Tabuada");
            }
        }, 30);
    })
    let resultado = await promise;
    console.log(resultado);
    iniciarTabuada(paragrafo, resultados, ordem, vetor);
}

//Esta é a Função que verifica se a Ordem da Tabuada é regressiva(false) ou progressiva(true)
function verificarOrdem(inicio, fim){
    if(inicio > fim){
        return false;
    }else if(inicio < fim){
        return true;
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
    verificarBotaoResponder();  
    try{
        if(verificarRespostas[1] === false){
            respostaUsuario((usuarioNumeroTabuada[Number(Math.floor(Math.random() * usuarioNumeroTabuada.length))] + inputRespostas.value));

            if(/[^\d+]/.test(inputRespostas.value)){
                throw new Error(`Não é possível mostrar a Tabuada do valor (${inputRespostas.value}). Por favor, informe um número que seja válido.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso calcular uma Tabuada sem que digites o número da Tabuada que será mostrada pra você.");
            }else if(/^[0]/.test(inputRespostas.value)){
                throw new Error("Desculpe, mas é que não posso calcular a Tabuada de (" + inputRespostas.value + ") por questões de organização.");
            }

            valoresInformados.numero = Number(inputRespostas.value);
            // respostaIACerta((IAOperador[Number(Math.floor(Math.random() * IAOperador.length))] + textoOpcoesOperadores), 1);
            chamarRespostaIAOperadores(1);

        }else if(verificarRespostas[2] === false){

            if(/^[1-4]$/.test(inputRespostas.value) === false){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Operador"));
                throw new Error(`O valor (${inputRespostas.value}) não é válido para escolha de um Operador. Por favor, informe um número válido.`);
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

            valoresInformados.operador = Number(inputRespostas.value);
            respostaIACerta("Por onde desejas que eu comece?", 2);

        }else if(verificarRespostas[3] === false){
            respostaUsuario((usuarioComecar[Number(Math.floor(Math.random() * usuarioComecar.length))] + inputRespostas.value));

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não é possível começar apartir do valor (${inputRespostas.value}). Por favor, informe um valor válido.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso te mostrar uma Tabuada sem antes digitares um número por onde começará o cálculo da Tabuada que você deseja ver.");
            }

            valoresInformados.inicio = Number(inputRespostas.value);
            respostaIACerta("Por onde desejas que eu termine?", 3);

        }else if(verificarRespostas[4] === false){
            respostaUsuario((usuarioTerminar[Number(Math.floor(Math.random() * usuarioTerminar.length))] + inputRespostas.value))

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não é possível terminar no valor (${inputRespostas.value}). Porr favor, informe um valor que sejá válido pra terminar.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error("Desculpe, mas é que não posso te mostrar uma Tabuada sem antes digitares um número por onde será terminado o cálculo da Tabuada que você deseja ver.");
            }else if(valoresInformados.inicio == inputRespostas.value){
                throw new Error(`O valor (${inputRespostas.value}) não pode ser o último número, porque já foi definido como primeiro.`);
            }

            valoresInformados.fim = Number(inputRespostas.value);
            let ordem = verificarOrdem(valoresInformados.inicio, valoresInformados.fim);
            // let res = respostaIACerta("Ok, farei a tua Tabuada de " + valoresInformados.numero, 4);
            // console.log(res);
            chamarTabuada(valoresInformados, ordem);
            console.log(valoresInformados);
            console.log("Ordem: ", ordem);

        }

    }catch(erro){
        respostaIAErro(erro.message);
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