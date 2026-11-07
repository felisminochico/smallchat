const iconMenu = window.document.querySelector("#icon-menu");
const caixaNavegacao = window.document.querySelector("#caixa-navegacao");
const navegacao = window.document.querySelector("#navegacao");
const navegacoes = window.document.querySelectorAll("nav#navegacao div.navegador");
const interfaces = window.document.querySelectorAll("main section.interface");
const botaoContactarDev = window.document.querySelector("button#botao-contactar-dev");
const botaoEnviar = window.document.querySelector("button#botao-enviar");
const caixaDev = window.document.querySelector("div#caixa-dev");
const janelaDev = window.document.querySelector("div#janela-dev");
const caixaEnviar = window.document.querySelector("div#caixa-enviar");
const janelaEnviar = window.document.querySelector("div#janela-enviar");
const nomePerfil = window.document.querySelector("p#nome-perfil");
const nomeUsuario = window.document.querySelector("input#nome-usuario");
const botaoAlterarNome = window.document.querySelector("button#alterar-nome");
const msgErroNomePerfil = window.document.querySelector("span#msg-erro-nome-perfil");
let interfaceAberta = 0;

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
    if(window.document.body.offsetWidth > 700){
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
        caixaDev.style.display = "none";
        caixaEnviar.style.display = "none";
        mostrarInterface(navegador, indice);
        event.stopImmediatePropagation();
    });
});

botaoContactarDev.addEventListener("click", function(){
    caixaDev.style.display = "flex";
})

caixaDev.addEventListener("click", function(){
    caixaDev.style.display = "none";
})

janelaDev.addEventListener("click", function(event){
    event.stopImmediatePropagation();
})

botaoEnviar.addEventListener("click", function(){
    caixaEnviar.style.display = "flex";
})

caixaEnviar.addEventListener("click", function(){
    caixaEnviar.style.display = "none";
})

janelaEnviar.addEventListener("click", function(event){
    event.stopImmediatePropagation();
})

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
    if(nomeUsuario.value.length < 1){
        desativarBotao(botaoAlterarNome);
    }else{
        ativarBotao(botaoAlterarNome);
    }
});

botaoAlterarNome.addEventListener("click", function(){
    try{
        if(nomeUsuario.value.length < 1){
            msgErroNomePerfil.innerHTML = "O Nome do Perfil não pode estar vazio.";
        }else if(/^[A-Z][a-z]{2,}(?:[0-9]{1,3}|[a-z]+)$/gu.test(nomeUsuario.value) === false){
            msgErroNomePerfil.innerHTML = "Nome inválido.";
        }else{
            nomePerfil.innerHTML = nomeUsuario.value;
            msgErroNomePerfil.innerHTML = "Nome alterado com sucesso.";
        }
    }catch(erro){

    }
});