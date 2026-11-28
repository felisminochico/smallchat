//Variaveis e constantes
const mensagemComeco = window.document.querySelector("p#mensagem-comeco");
const paragrafoNomeUsuario = window.document.querySelector("p#paragrafo-nome-usuario");
const sectionMensagens = window.document.querySelector("section#section-mensagens");
const mensagemIA = window.document.querySelector("div.mensagem-IA");
const firstMessage = window.document.querySelector("div#first-msg-IA");
const inputRespostas = window.document.querySelector("input#numero");
const botaoResponder = window.document.querySelector("button#botao-responder");
const verificarRespostas = [null, false, false, false, false];
const valoresInformados = {numero: 1, operador: 1, inicio: 1, fim: 2};
const valoresOperadores = [null, "Multiplicação", "Subtração", "Divisão", "Adição"];
let respostaInterval = false;

//Arrays de Mensagens
const usuarioNumeroTabuada = ["Quero que faças pra mim a tabuada de ", "Eu desejo que faças a tabuada de ", "Quero ver a tabuada de ", "Me mostre a tabuada de "];
const usuarioOperador = ["Faça com o operador de ", "Faça a Tabuada com o operador de ", "Eu escolho o operador de "];
const usuarioComecar = ["Quero que comeces a ", "Comece a ", "Desejo que comeces a "];
const usuarioTerminar = ["Quero que termines de ", "Termine de ", "Desejo que termines de "];
const IANumeroTabuada = ["Qual é a tabuada que desejas ver agora?", "Diga pra mim qual é a tabuada que farei pra você agora.", "Qual é a tabuada que queres que eu calcule agora?", "Vamos fazer qual tabuada agora?", "Qual é a tabuada que está na tua mente agora?"];
const IAOperador = ["Qual dessas opções desejas pra fazer a tua tabuada?", "Escolha o operador da Tabuada que usarei pra resolver a Tabuada!", "Me diz qual o operador que queres que eu use na Tabuada."];
const IAComecar = ["Por onde comecarei a ", "Qual é o número que comecarei a ", "Por onde desejas que eu comece a ", "Me diga o número onde vou começar a "];
const IATerminar = ["Por onde terminarei de ", "Qual é o último númro que terminarei de ", "Por onde desejas que eu termine de ", "Me diga o número onde vou terminar de "];

//Inicializando a mensagem de começo da Tabuada
mensagemComeco.innerHTML = IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}";

//Esta é a Função que retorna um determinado texto que será escrito e esperado por outras configurações
async function promessa(vetor, paragrafo, paramSpan = undefined, tempo = 30){
    let c = 0;
    const span = paramSpan ?? window.document.createElement("span");
    paragrafo.appendChild(span);

    return new Promise(function(resolve, reject){
        let interval = setInterval(function(){
            span.innerHTML += vetor[c];
            c++;
            if(c == vetor.length){
                clearInterval(interval);
                resolve("Terminado a Promise da Tabuada");
            }
        }, tempo);
    })
}

function desativarMensagemComeco(){
    firstMessage.style.display = "none";
}

//Esta é a função que verifica se a Resposta da IA foi terminada e se a caixa de texto tem um valor, pra poder ativar o Botão
function verificarRespostaInterval(){
    if(inputRespostas.value.length >= 1 && respostaInterval === false){
        ativarBotaoResposta();
    }
}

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
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);
    const vetor = textoIA.split("");

    let resultado = await promessa(vetor, paragrafo);
    console.log(resultado);
    respostaInterval = false;
    verificarRespostaInterval();
}

function respostaIACerta(textoIA, posicao){
    verificarRespostas[Number(posicao)] = true;
    setTimeout(function(){
        respostaIA((textoIA + " \u{1F60E}"));
    }, 500);
}

function respostaIAErro(textoIA){
    setTimeout(function(){
        respostaIA(("\u{274c} " + textoIA + " \u{1F60E}"));
    }, 500);
}

function verificarBotaoResponder(){
    if(botaoResponder.disabled === true){
        ativarBotaoResposta();
    }else if(botaoResponder.disabled === false){
        desativarBotaoResposta();
    }
}

async function respostaIAOperadores(paragrafo, opcoes, contador){
    const vetor = opcoes[contador].split("");
    return promessa(vetor, paragrafo);
}

async function iniciarRespostaIAOperadores(paragrafo, opcoes, contador){
    if(contador == opcoes.length){
        console.log("Terminado de mostrar as opções da Tabuada!");
        respostaInterval = false;
        verificarRespostaInterval();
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
    let contador = 0;
    let opcoes = ["1 para Multiplicação (x)", "2 para Subtração (-)", "3 para Divisão (\u{00F7})", "4 para Adição (+)"];
    const vetor = (IAOperador[Number(Math.floor(Math.random() * IAOperador.length))].split(""));
    vetor.push("\u{1F914}");
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    const paragrafo = window.document.createElement("p");
    mensagemIA.appendChild(paragrafo);
    sectionMensagens.appendChild(mensagemIA);

    let resultado = await promessa(vetor, paragrafo);
    console.log(resultado);
    iniciarRespostaIAOperadores(paragrafo, opcoes, contador);
}

function verificarTextoOperador(respostaOperador){
    let texto = "";

    switch (respostaOperador){
        case 1:
            texto = "multiplicar";
            break;
        case 2:
            texto = "subtrair";
            break;
        case 3:
            texto = "dividir";
            break;
        case 4:
            texto = "somar";
            break;
    }

    return texto;
}

//Esta é a Função principal da Tabuada que faz o cálculo geral e insere os valores no corpo da mensagem
function tabuada(paragrafo, numero, inicio, operador){
    let vetor = [];

    switch (operador){
        case 1:
            vetor = `${numero} x ${inicio} = ${(numero * inicio).toLocaleString("pt-AO")} \u{2714}`.split("");
            break;

        case 2:
            vetor = `${numero} - ${inicio} = ${(numero - inicio).toLocaleString("pt-AO")} \u{2714}`.split("");
            break;

        case 3:
            vetor = `${numero} \u{00F7} ${inicio} = ${(numero / inicio).toLocaleString("pt-AO", {maximumFractionDigits: 6})} \u{2714}`.split("");
            break;

        case 4:
            vetor = `${numero} + ${inicio} = ${Number(numero + inicio).toLocaleString("pt-AO")} \u{2714}`.split("");
            break;
    }

    return promessa(vetor, paragrafo, undefined, 15);
}

//Esta é a função que muda os valores da posição do vetor de respostas
function reiniciarVerificarRespostas(vetor){
    for(let c = 1; c < vetor.length; c++){
        vetor[c] = false;
    }
}

//Esta é a Função que inicia a Tabuada e para quando ela termina
async function iniciarTabuada(paragrafo, resultados, ordem){
    try{
        let texto = `Aqui está! Terminei de resolver a Tabuada de ${resultados.numero} usando o operador de ${valoresOperadores[Number(resultados.operador)]}. \u{2705}`;
        const vetor = texto.split("");
        const span = window.document.createElement("span");
        span.setAttribute("id", "msg-termino-tabuada");

        if(ordem === true){
            if(resultados.inicio > resultados.fim){
                console.log("Tabuada Terminada!");
                let resultado = await promessa(vetor, paragrafo, span);
                console.log(resultado);
                await respostaIA(IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}");
                reiniciarVerificarRespostas(verificarRespostas);
                console.log(verificarRespostas);
                inputRespostas.focus();
                return;
            }
        }

        if(ordem === false){
            if(resultados.inicio < resultados.fim){
                console.log("Tabuada terminada!");
                let resultado = await promessa(vetor, paragrafo, span);
                console.log(resultado);
                await respostaIA(IANumeroTabuada[Number(Math.floor(Math.random() * IANumeroTabuada.length))] + "\u{1F607}");
                reiniciarVerificarRespostas(verificarRespostas);
                console.log(verificarRespostas);
                inputRespostas.focus();
                return;
            }
        }

        let resposta = await tabuada(paragrafo, resultados.numero, resultados.inicio, resultados.operador);
        console.log(resposta);
        resultados.inicio = ordem === true ? resultados.inicio + 1 : resultados.inicio - 1;
        iniciarTabuada(paragrafo, resultados, ordem);

    }catch(erro){
        console.error("Algo inesperado: " + erro.message);
    }    
}

function desativarBotaoResposta(){
    botaoResponder.disabled = true;
    botaoResponder.style.cursor = "auto";
    botaoResponder.style.opacity = "0.4"
}

function ativarBotaoResposta(){
    botaoResponder.disabled = false;
    botaoResponder.style.cursor = "pointer";
    botaoResponder.style.opacity = "1";
}

//Esta é a Função que cria o corpo da mensagem da Tabuada
async function chamarTabuada(resultados, ordem){
    let texto = `Ok, Tá legal! Vou fazer uma Tabuada de ${resultados.numero}, começando o cálculo em ${resultados.inicio} e terminando em ${resultados.fim}. \u{2705}`;
    const vetor = texto.split("");
    const mensagemIA = window.document.createElement("div");
    mensagemIA.setAttribute("class", "mensagem-IA");
    mensagemIA.setAttribute("id", "ultima-msg-IA");
    const paragrafo = window.document.createElement("p");
    sectionMensagens.appendChild(mensagemIA);
    mensagemIA.appendChild(paragrafo);
    const span = window.document.createElement("span");
    span.setAttribute("id", "msg-comeco-tabuada");

    let resultado = await promessa(vetor, paragrafo, span);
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

inputRespostas.addEventListener("input", function(){
    if(this.value.length < 1){
        desativarBotaoResposta();
    }else if(this.value.length >= 1 && respostaInterval === false){
        ativarBotaoResposta();
    }
})

botaoResponder.addEventListener("click", function(event){
    desativarMensagemComeco();
    desativarBotaoResposta();
    respostaInterval = true;

    try{
        inputRespostas.value = (inputRespostas.value).trim();

        if(verificarRespostas[1] === false){
            respostaUsuario((usuarioNumeroTabuada[Number(Math.floor(Math.random() * usuarioNumeroTabuada.length))] + inputRespostas.value));

            if(/[^\d+]/g.test(inputRespostas.value) === true){
                throw new Error(`Não é possível mostrar a Tabuada do valor (${inputRespostas.value}), porque não é um número inteiro e positivo. Vamos lá, ${nomePrincipalUsuario.innerHTML}, tente de novo.`);
            }else if(/^[0]/.test(inputRespostas.value)){
                throw new Error(`Desculpe, ${nomePrincipalUsuario.innerHTML}, mas é que não posso resolver a Tabuada de 0 por questões de prática e organização. Peço que digites um outro número, vamos lá.`);
            }else if(inputRespostas.value.length < 1){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, não tenho como saber qual é a Tabuada que desejas ver sem que digites o número da Tabuada. Vamos lá, digite pelo menos um número pra prosseguirmos com a Tabuada.`);
            }else if(inputRespostas.value > 9999){
                throw new Error(`Desculpe, mas é que números acima de 9999 são extensos e complexos demais pra o tipo de resolução que entrego pra você. De preferência, peço que escolhas um número entre 1 e 9999. Faça isso, ${nomePrincipalUsuario.innerHTML}!`);   
            }

            valoresInformados.numero = Number(inputRespostas.value);

            setTimeout(function(){
                chamarRespostaIAOperadores(1);
            }, 500);

        }else if(verificarRespostas[2] === false){

            if(/^[1-4]$/.test(inputRespostas.value) === false){
                respostaUsuario((usuarioOperador[Number(Math.floor(Math.random() * usuarioOperador.length))] + "Operador"));
                throw new Error(`${nomePrincipalUsuario.innerHTML}, apenas existem 4 opções que fazem referência aos operadores disponíveis no Sistema. Escolha uma das opções respectivamente ao seu número definido. Vamos lá!`);
            }else if(inputRespostas.value.length < 1){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, você sabe que não existe uma Tabuada sem um operador. Então, digite um número referente a um operador existente no Sistema. Vamos lá!`);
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
            let textoOperador = verificarTextoOperador(valoresInformados.operador);                
            respostaIACerta((IAComecar[Number(Math.floor(Math.random() * IAComecar.length))] + textoOperador + "?"), 2);

        }else if(verificarRespostas[3] === false){
            let textoOperador = verificarTextoOperador(valoresInformados.operador);
            respostaUsuario((usuarioComecar[Number(Math.floor(Math.random() * usuarioComecar.length))] + textoOperador + " apartir de " + inputRespostas.value));

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não posso começar a ${textoOperador} apartir do valor (${inputRespostas.value}). Me diga um número aceitável e que seja diferente de 0, ${nomePrincipalUsuario.innerHTML}. Vamos lá!`);
            }else if(inputRespostas.value.length < 1){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, não posso te mostrar uma Tabuada sem antes digitares um número por onde começarei a ${textoOperador}. Vamos lá!`);
            }else if(inputRespostas.value > 9999){
                throw new Error("Desculpe, mas é que números acima de 9999 são extensos e complexos demais pra o tipo de resolução que entrego pra você. De preferência, peço que escolhas um número entre 1 e 9999.");
            }

            valoresInformados.inicio = Number(inputRespostas.value);
            respostaIACerta((IATerminar[Number(Math.floor(Math.random() * IATerminar.length))] + textoOperador + "?"), 3);

        }else if(verificarRespostas[4] === false){
            let textoOperador = verificarTextoOperador(valoresInformados.operador);
            respostaUsuario((usuarioTerminar[Number(Math.floor(Math.random() * usuarioTerminar.length))] + textoOperador + " em " + inputRespostas.value))

            if(/[^0-9]/.test(inputRespostas.value) || /^[0]/.test(inputRespostas.value)){
                throw new Error(`Não posso terminar de ${textoOperador} no valor (${inputRespostas.value}). Me diga um número aceitável e que seja diferente de 0, ${nomePrincipalUsuario.innerHTML}. Vamos lá!`);
            }else if(inputRespostas.value.length < 1){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, não posso te mostrar uma Tabuada sem antes digitares um número por onde terminarei de ${textoOperador}. Vamos lá!`);
            }else if(valoresInformados.inicio == inputRespostas.value){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, o número (${inputRespostas.value}) já definiste pra ser o primeiro número onde começará a resolução, agora, defina um número diferente por onde terminará a resolução. Vamos lá!`);
            }else if(inputRespostas.value > 9999){
                throw new Error(`Desculpe, ${nomePrincipalUsuario.innerHTML}, mas é que números acima de 9999 são extensos e complexos demais pra o tipo de resolução que entrego pra você. De preferência, peço que escolhas um número entre 1 e 9999. Vamos lá!`);
            }

            valoresInformados.fim = Number(inputRespostas.value);

            if(Math.abs((valoresInformados.inicio - valoresInformados.fim)) > 100){
                throw new Error(`${nomePrincipalUsuario.innerHTML}, a diferença entre o primeiro número e o último número da Tabuada não pode ser maior que 100. Digite um número que não ultrapasse essa diferença. Vamos lá!`);
            }

            let ordem = verificarOrdem(valoresInformados.inicio, valoresInformados.fim);
            setTimeout(function(){
                chamarTabuada(valoresInformados, ordem);
            }, 500);
            console.log(valoresInformados);
            console.log("Ordem: ", ordem);
            console.log(Math.abs((valoresInformados.inicio - valoresInformados.fim)))

        }

        inputRespostas.value = "";

    }catch(erro){
        respostaIAErro(erro.message);
        inputRespostas.value = "";
    }
});