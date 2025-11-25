// try and catch
async function fetchDadosTeclas() {
    try {
        const resposta = await fetch('teclas.json');
        const dados = await resposta.json();

        //throw new Error("Erro forçado para teste");
        return dados;
    } catch (erro) {
        console.error('Erro ao buscar dados das teclas:', erro);
        return [];
    }
}

function tocaSom(seletorAudio) {
    const elemento = document.querySelector(seletorAudio);
    
    if (elemento && elemento.localName === 'audio') {
        elemento.play();
    } else{
        console.log('Elemento não encontrado ou seletor inválido');
    }
}


///new code
function criarTeclas (dadosTeclas) {
    const sectionTeclado = document.querySelector('.teclado');
    const body = document.body;


    // if para vlidar se o sectionTeclado existe
    // verificar se ha dados (dadosteclas)
    if (sectionTeclado === null || !dadosTeclas || !dadosTeclas.length) {
        console.log('Seção do teclado não encontrada ou dados inválidos');
        return;
    } else {
        console.log('Seção do teclado encontrada e dados válidos');
    }

    for (let contador = 0; contador < dadosTeclas.length; contador++) {
        const tecla = dadosTeclas[contador];


        const botao = document.createElement('button');
        botao.className = `tecla ${tecla.classeCss}`;
        botao.textContent = tecla.label;

        const audio = document.createElement('audio');
        audio.src = tecla.arquivoSom;
        audio.id = tecla.idAudio;

    
        
        sectionTeclado.appendChild(botao);
        body.appendChild(audio);
        
        const seletorAudio = `#${tecla.idAudio}`;
        // botao.onclick = () => audio.play();
        botao.onclick = function() {
            tocaSom(seletorAudio);
        }



        //adiciona e remove a classe ativa no teclado
        botao.onkeydown = function(evento) {
            if ( evento.code === 'Space' || evento.code === 'Enter')
            botao.classList.add('ativa');
        }

        botao.onkeyup = function() {
            botao.classList.remove('ativa');
        }


    }
}


async function inicializa() {
    if(document.readyState === 'loading') {
        await new Promise( resolve => {
            document.addEventListener('DOMContentLoaded', resolve);
        });
    }

    const dadosTeclas = await fetchDadosTeclas();
    criarTeclas(dadosTeclas);
}

inicializa();