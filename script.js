document.addEventListener('DOMContentLoaded', () => {
    console.log("O script do zoom carregou com sucesso!");

    const container = document.querySelector('.banner');
    const img = document.querySelector('.zoom');

    if (container && img) {
        container.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = container.getBoundingClientRect();
            const x = ((e.clientX - left) / width) * 100;
            const y = ((e.clientY - top) / height) * 100;
            
            img.style.transformOrigin = `${x}% ${y}%`;
        });

        container.addEventListener('mouseleave', () => {
            img.style.transformOrigin = 'center center';
        });
    } else {
        console.error("Erro: Não achei as classes .zoom-container ou .zoom no HTML!");
    }
});

function trocarDestino() {
    const imgTroca = document.getElementById('placeholder');

    const checkPraia = document.getElementById('checkPraia');
    const checkMontanha = document.getElementById('checkMontanha');
    const checkNeve = document.getElementById('checkNeve');

    if (checkPraia.checked) {
        imgTroca.src = 'https://media.tacdn.com/media/attractions-splice-spp-674x446/06/70/32/5e.jpg';
        imgTroca.style.display = 'block';
        
        document.getElementById("lista").innerText = 'Rio de Janeiro, Brasil'
        document.getElementById("info-clima").innerText = 'Tropical Úmido';
        document.getElementById("info-moeda").innerText = 'Real (BRL)';
        document.getElementById("info-idioma").innerText = 'Português';

    } else if (checkMontanha.checked) {
        imgTroca.src = 'https://tourguideinnepal.com/wp-content/uploads/2023/12/nagarkot-market.jpg';
        imgTroca.style.display = 'block';

        document.getElementById("lista").innerText = 'Nagarkot, Nepal'
        document.getElementById("info-clima").innerText = 'Subtropical Alpino';
        document.getElementById("info-moeda").innerText = 'Rúpia Napalesa (NPR)';
        document.getElementById("info-idioma").innerText = 'Nepalês';

    } else if (checkNeve.checked) {
        imgTroca.src = 'https://viagemeturismo.abril.com.br/wp-content/uploads/2016/10/innsbruck.jpeg?quality=70&strip=info&w=1024&crop=1';
        imgTroca.style.display = 'block';
        
        document.getElementById("lista").innerText = 'Innsbruck, Austria'
        document.getElementById("info-clima").innerText = 'Temperado Continental';
        document.getElementById("info-moeda").innerText = 'Euro (€)';
        document.getElementById("info-idioma").innerText = 'Alemão';

    } else {
        imgTroca.src = '';
        imgTroca.style.display = 'none';
        document.getElementById("lista").innerText = '';
        document.getElementById("info-clima").innerText = '';
        document.getElementById("info-moeda").innerText = '';
        document.getElementById("info-idioma").innerText = '';
    }
}

function solicitacao() {
    const nomed = document.getElementById('name').value;
    const emaild = document.getElementById('email').value;
    const datad = document.getElementById('data').value;
    const viagem = document.getElementById('viagem').value;

    if (nomed !== '' && emaild !== '' && datad !== '' && viagem !== '') {
        
        alert('Sua solicitação foi aceita! Entraremos em contato em breve.');
        
        document.getElementById('formulario').reset();

    } else {
        alert('Por favor, preencha todos os campos solicitados!');
    }
}

const emailCorreto = 'admin@horizonte.com'

const senhaCorreta = '123456'

function entrar() {
    const emailDigitado = document.getElementById('emailogin').value;
    const senhaDigitada = document.getElementById('senha').value;

    if (emailDigitado === emailCorreto && senhaDigitada === senhaCorreta) {
        
        const caixa = document.getElementById('minhaPopup');
        caixa.style.display = 'flex'

        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);

    } else {
        window.location.href = 'https://searchlab.com.br/wp-content/uploads/2020/12/Captura-de-Tela-2020-12-14-a%CC%80s-12.58.55.png'
    }
}

function BuscarCep() {
    const SEU_CEP = document.getElementById("cep").value;

    fetch(`https://viacep.com.br/ws/${SEU_CEP}/json/`)
        .then(response => response.json()) 
        .then(dados => {
            
            if (dados.erro) {
                alert("CEP não encontrado!");
            } else {
                document.getElementById("rua").value = dados.logradouro;
                document.getElementById("bairro").value = dados.bairro;
                document.getElementById("cidade").value = dados.localidade;
                document.getElementById("uf").value = dados.uf;
            }
        })
        .catch(error => {
            console.error("Erro na busca:", error);
            alert("Erro ao buscar o CEP. Verifique a conexão.");
        });
}
            
function fazerCadastro() {
    const nome = document.getElementById("nomec").value;
    const email = document.getElementById("emailoginc").value;
    const cep = document.getElementById("cep").value;
    const rua = document.getElementById("rua").value;
    const bairro = document.getElementById("bairro").value;
    const cidade = document.getElementById("cidade").value;
    const uf = document.getElementById("uf").value;
    const senha = document.getElementById("senhalogin").value;

    if (nome === "" || email === "" || cep === "" || rua === "" || bairro === "" || cidade === "" || uf === "" || senha === "") {
        alert("Ops! Você esqueceu de preencher algum campo.");
    } else {
        const usuarioCadastrado = {
            nome: nome,
            email: email,
            endereco: {
                cep: cep,
                rua: rua,
                bairro: bairro,
                cidade: cidade,
                estado: uf
            }
        };

        console.log("Objeto Criado:", usuarioCadastrado);
        alert("Cadastro realizado com sucesso!");
    }
}

