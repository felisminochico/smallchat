//Atualização automática do Tema do Sistema;
window.document.body.classList = localStorage.getItem("temaSistema") ?? "default";

//Variáveis globais
const imagemUsuario = window.document.querySelector("img#imagem-usuario");
const iconMenu = window.document.querySelector("#icon-menu");
const iconesMenu = window.document.querySelectorAll("nav#navegacao img");
const caixaNavegacao = window.document.querySelector("#caixa-navegacao");
const navegacao = window.document.querySelector("nav#navegacao");
const navegacoes = window.document.querySelectorAll("nav#navegacao button.navegador");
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
const botaoNovoChat = window.document.querySelector("button#botao-novo-chat");
let interfaceAberta = 0;

//Atribuição automática do nome principal do usuário, se já definido
nomePrincipalUsuario.innerHTML = localStorage.getItem("nome") ?? "Caro Usuário";
nomePerfil.innerHTML = localStorage.getItem("nome") ?? "Nome do Perfil";

//Função que muda a cor do Tema do Sistema
function mudarTemaSistema(tema){
    if(window.document.body.classList.contains(tema)){
        return;
    }else{
        window.document.body.classList = "";
        window.document.body.classList.add(tema);
        window.localStorage.setItem("temaSistema", tema);
    }
}

//Eventos do DOM e funções
function fecharMenuSmartPhone(){
    caixaNavegacao.style.animation = "caixaNavegacao 0.6s forwards";
    caixaNavegacao.style.animationDirection = "reverse";
    navegacao.style.animation = "fecharMenu 0.5s forwards";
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

//Função para abrir Menu Mobile
function abrirMenu(){
    caixaNavegacao.style.display = "block";
    caixaNavegacao.style.animation = "caixaNavegacao 0.3s forwards";
    navegacao.style.animation = "abrirMenu 0.3s forwards";
}

caixaNavegacao.addEventListener("click", function(event){
    fecharMenuSmartPhone();
});

navegacao.addEventListener("click", function(event){
    event.stopImmediatePropagation();
});

//Função que mostra as interfaces do Sistema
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

//Configuração para alterar o Nome do Perfil do Usuário na sua respectiva variavel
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

//Função para mudar o estado da Mensagem ao configurar o Nome do Perfil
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

//Configuração para alterar o Nome do Perfil e verificar a sua validação.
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

//Configuração para um Novo Chat do Sistema
botaoNovoChat.addEventListener("click", function(event){
    window.location.reload();
});