localStorage.clear();
const header = window.document.getElementsByTagName("header")[0];
const menu = window.document.getElementsByTagName("menu")[0];
const sectionRespostas = window.document.querySelector("section#section-respostas");
const elementosCorSecundario = window.document.querySelectorAll(".tema-cor-secundario");
const paragrafos = window.document.querySelectorAll(".texto");
const titulos = window.document.querySelectorAll(".interface h1");
const subTitulos = window.document.querySelectorAll(".interface h2");
const botoesInterface = window.document.querySelectorAll(".interface button");
const inputsTema = window.document.querySelectorAll(".interface input");
const imagemUsuario = window.document.querySelector("img#imagem-usuario");
const textoTema = window.document.querySelectorAll(".texto-tema");
const mensagensUsuario = window.document.querySelectorAll("div.mensagem-usuario p");
const iconMenu = window.document.querySelector("#icon-menu");
const iconesMenu = window.document.querySelectorAll("nav#navegacao img");
const caixaNavegacao = window.document.querySelector("#caixa-navegacao");
const navegacao = window.document.querySelector("nav#navegacao");
const navegacoes = window.document.querySelectorAll("nav#navegacao div.navegador");
const interfaces = window.document.querySelectorAll("main section.interface");
const botaoContactarDev = window.document.querySelector("button#botao-contactar-dev");
const botaoEnviar = window.document.querySelector("button#botao-enviar");
const caixaContacto = window.document.querySelector("div#caixa-contacto");
const janelaContacto = window.document.querySelector("div#janela-contacto");
const tituloJanela = window.document.querySelector("h2#titulo-janela");
const nomePerfil = window.document.querySelector("p#nome-perfil");
const nomeUsuario = window.document.querySelector("input#nome-usuario");
const botaoAlterarNome = window.document.querySelector("button#alterar-nome");
const msgErroNomePerfil = window.document.querySelector("span#msg-erro-nome-perfil");
const nomePrincipalUsuario = window.document.querySelector("strong#nome-principal-usuario");
let interfaceAberta = 0;

//Variáveis de cores do Sistema
let fundoHeader;
let fundoHeaderGradient;
let fundoNavHeaderGradient;
let fundoNavHeader;
let fundoTabuada;
let corLetraIA;
let fundoInterface;
let blurInterfaces;
let fundoBotoes;
let fundoTitulos;
let fundoInputs;
let fundoParagrafos;
let corLetraGeral;
// let corAbsoluta;
// let corPrimaria;
// let corSecundaria;
// let corLetras;
// let fundoTitulos;
// let fundoBotoes;
// let fundoInputs;

//Atribuição automática do nome principal do usuário, se já definido
nomePrincipalUsuario.innerHTML = localStorage.getItem("nome") ?? "Caro Visitante";
nomePerfil.innerHTML = localStorage.getItem("nome") ?? "Nome do Perfil";

function mudarTemaSistema(fundoHeader, fundoHeaderGradient, fundoNavHeaderGradient, corLetraIA, corLetraGeral, fundoTitulos, fundoBotoes, fundoInputs, sombraInputs, fundoInterface, fundoParagrafos, fundoTabuada){
    header.style.backgroundImage = fundoHeaderGradient;
    navegacao.style.backgroundImage = fundoNavHeaderGradient;

    for(let c = 0; c < elementosCorSecundario.length; c++){
        elementosCorSecundario[c].style.backgroundColor = fundoHeader;
        elementosCorSecundario[c].style.borderColor = corLetras;
    }

    navegacoes.forEach(function(valor, chave, navegador){
        valor.addEventListener("mouseenter", () =>{
            valor.style.backgroundColor = fundoBotoes
        });

        valor.addEventListener("mouseleave", () =>{
            valor.style.backgroundColor = fundoHeader;
        })
    })

    interfaces[0].style.backgroundColor = fundoTabuada;
    for(let c = 1; c < interfaces.length; c++){
        interfaces[c].style.backgroundColor = fundoInterface;
    }

    for(let c = 0; c < paragrafos.length; c++){
        paragrafos[c].style.backgroundColor = fundoParagrafos;
        paragrafos[c].style.color = corLetraGeral;
    }

    for(let c = 0; c < titulos.length; c++){
        titulos[c].style.backgroundColor = fundoTitulos;
        titulos[c].style.color = corLetraGeral;
    }

    for(let c = 0; c < subTitulos.length; c++){
        subTitulos[c].style.color = corLetraGeral;
    }

    for(let c = 0; c < botoesInterface.length; c++){
        botoesInterface[c].style.backgroundColor = fundoBotoes;
        botoesInterface[c].style.color = corAbsoluta;
    }

    for(let c = 0; c < textoTema.length; c++){
        textoTema[c].style.color = corLetras;
    }

    for(let c = 0; c < inputsTema.length; c++){
        inputsTema[c].style.backgroundColor = fundoInputs;
        inputsTema[c].style.boxShadow = sombraInputs;
        inputsTema[c].style.outline = `2px solid ${corLetras}`;
    }
    // inputsTema[0].style.backgroundColor = corAbsoluta;

    for(let c = 0; c < mensagensUsuario.length; c++){
        mensagensUsuario[c].style.backgroundColor = fundoBotoes;
        mensagensUsuario[c].style.color = corLetras;
    }

    for(let c = 0; c < navegacoes.length; c++){
        navegacoes[c].style.borderColor = corLetras;
    }
}

if(localStorage.getItem("temaSistema") !== null){
    if(localStorage.getItem("temaSistema") == "white"){
        corAbsoluta = "white";
        corPrimaria = "rgb(240, 235, 235)";
        corSecundaria = "rgb(200, 190, 190)";
        corLetras = "black";
        fundoTitulos = "transparent";
        fundoBotoes = "rgb(45, 38, 38)";
        iconesMenu[0].src = "icons/dark-star.png";
        iconesMenu[1].src = "icons/dark-user.png";
        iconesMenu[2].src = "icons/dark-sun.png";
        iconesMenu[3].src = "icons/dark-about.png";
        imagemUsuario.src = "icons/dark-user.png";
        iconMenu.src = "icons/cardapio.png";
    }else if(localStorage.getItem("temaSistema") == "black"){
        corAbsoluta = "rgb(25, 25, 25)";
        corPrimaria = "rgb(35, 30, 30)";
        corSecundaria = "rgb(70, 60, 60)";
        corLetras = "white";
        fundoTitulos = "transparent";
        fundoBotoes = "rgb(240, 240, 240)";
        fundoInputs = "white";
    }else if(localStorage.getItem("temaSistema") == "default"){
        fundoHeader = "none";
        fundoHeaderGradient = "linear-gradient(to right, var(--cor1), var(--cor3))";
        fundoNavHeaderGradient = "linear-gradient(to top, var(--cor3), var(--cor1))";
        fundoTabuada = "white";
        corLetraIA = "black";
        corLetraGeral = "white"
        fundoInterface = "rgba(6, 6, 53, 0.562)";
        sombraInputs = "10px";
        fundoBotoes = "rgb(79, 6, 148)";
        fundoTitulos = "rgb(6, 6, 53)";
        fundoInputs = "white";
        fundoParagrafos = "29, 28, 28";
    }
    mudarTemaSistema(fundoHeader, fundoHeaderGradient, fundoNavHeaderGradient, corLetraIA, corLetraGeral, fundoTitulos, fundoBotoes, fundoInputs, sombraInputs, fundoInterface, fundoParagrafos, fundoTabuada);
}else{
    console.log("Tema indefinido.");
}

//Eventos do DOM e funções
function fecharMenuSmartPhone(){
    caixaNavegacao.style.animation = "caixaNavegacao 0.6s forwards";
    caixaNavegacao.style.animationDirection = "reverse";
    navegacao.style.animation = "fecharMenu 0.6s forwards";
    setTimeout(function(){
        caixaNavegacao.style.display = "none";
    }, 100);
}

window.addEventListener("resize", function(){
    if(window.document.body.offsetWidth > 700.1){
        caixaNavegacao.style.animation = "caixaNavegacao 0.1s forwards";
        caixaNavegacao.style.animationDirection = "reverse";
        navegacao.style.animation = "fecharMenu 0.1s forwards";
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
    event.stopImmediatePropagation();
});

function mostrarInterface(navegador, indice){
    try{
        if(Number(interfaceAberta && indice) >= 1 && Number(interfaceAberta && indice) < navegacoes.length){
            if(Number(interfaceAberta) == Number(indice)){
                return;
            }else{
                interfaces[interfaceAberta].style.display = "none";
                interfaces[indice].style.display = "flex";
                interfaceAberta = indice;
            }
        }else if((Number(interfaceAberta) >= 1 && Number(interfaceAberta) < navegacoes.length) && (Number(indice) == 0)){
            interfaces[interfaceAberta].style.display = "none";
            interfaceAberta = indice;
        }else if((Number(interfaceAberta) == 0) && (Number(indice) >= 1 && Number(indice) < navegacoes.length)){
            interfaces[indice].style.display = "flex";
            interfaceAberta = indice;
        }else if((Number(interfaceAberta) == 0 && Number(indice) == 0)){
            return;
        }
    }catch(erro){
        console.error("Algo deu erro: " + erro.message);
    }
}

navegacoes.forEach(function(navegador, indice, navegacoes){
    navegador.addEventListener("click", function(event){
        fecharMenuSmartPhone();
        caixaContacto.style.display = "none";
        mostrarInterface(navegador, indice);
        event.stopImmediatePropagation();
    });
});

caixaContacto.addEventListener("click", function(){
    caixaContacto.style.display = "none";
});

janelaContacto.addEventListener("click", function(event){
    event.stopImmediatePropagation();
});

function mostrarJanela(textoTitulo = "Título da janela"){
    tituloJanela.innerHTML = textoTitulo;
    caixaContacto.style.display = "flex";
}

function ativarBotao(botao){
    botao.disabled = false;
    botao.style.opacity = "1";
    botao.style.cursor = "pointer";
}

function desativarBotao(botao){
    botao.disabled = true;
    botao.style.opacity = "0.5";
    botao.style.cursor = "auto";
}

//Configuração para alterar o Nome do Perfil do Usuário
nomeUsuario.addEventListener("input", function(event){
    if(msgErroNomePerfil.style.display === "inline-block"){
        msgErroNomePerfil.style.display = "none";
    }

    if(nomeUsuario.value.length < 1){
        desativarBotao(botaoAlterarNome);
    }else{
        ativarBotao(botaoAlterarNome);
    }
});

function mudarMensagemErro(cor, texto){
    if(cor === "green"){
        localStorage.setItem("nome", nomeUsuario.value);
        nomePrincipalUsuario.innerHTML = localStorage.getItem("nome");
        nomePerfil.innerHTML = localStorage.getItem("nome");
        nomeUsuario.value = "";
        desativarBotao(botaoAlterarNome);
        setTimeout(() =>{
            msgErroNomePerfil.style.display = "none";
        },2000);
    }

    msgErroNomePerfil.style.display = "inline-block";
    msgErroNomePerfil.innerHTML = texto;
    msgErroNomePerfil.style.backgroundColor = cor;
}

botaoAlterarNome.addEventListener("click", function(){
    try{
        nomeUsuario.value = (nomeUsuario.value).trim();

        if(nomeUsuario.value === nomePerfil.innerHTML){
            mudarMensagemErro("red", "Este nome já existe.");
        }else if(nomeUsuario.value.length < 1 || nomeUsuario.value.length > 20){
            mudarMensagemErro("red", "Apenas é permitido 3 à 20 caracteres.");
        }else if(/^\p{Lu}\p{Ll}{2,}(\p{Ll}{2,}|\d{1,3})?$/u.test(nomeUsuario.value)){
            mudarMensagemErro("green", "Nome alterado com sucesso.");
        }else if(/^\p{Lu}\p{Ll}{2,}\s\p{Lu}\p{Ll}{2,}$/u.test(nomeUsuario.value)){
            mudarMensagemErro("green", "Nome alterado com sucesso.");
        }else if(/^\p{Ll}/u.test(nomeUsuario.value) || /^[0-9]/.test(nomeUsuario.value)){
            mudarMensagemErro("red", `Deve começar com letra maiúscula.`);
        }else{
            mudarMensagemErro("red", "Nome inválido.");
        }
    }catch(erro){
        console.error(erro.message)
        msgErroNomePerfil.innerHTML = `Erro: ${erro.message}`;
    }
});