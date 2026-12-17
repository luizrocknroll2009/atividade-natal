/* =====================================
   CAPTURAR OS ELEMENTOS DO HTML
===================================== */


const form = document.getElementById('formNatal');
const inputCep = document.getElementById('cep');
const inputRua = document.getElementById('rua');
const inputBairro = document.getElementById('bairro');
const inputCidade = document.getElementById('cidade');
const inputEstado = document.getElementById('estado');


/* =====================================
   BUSCAR ENDEREÇO AUTOMATICAMENTE PELO CEP
===================================== */


inputCep.addEventListener('blur', () => {


    // Remove caracteres que não sejam números
    const cepLimpo = inputCep.value.replace(/\D/g, '');


    // Verifica se o CEP possui 8 números
    if (cepLimpo.length !== 8) return;


    // Consulta a API ViaCEP
    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(resposta => resposta.json())


        .then(dados => {


            // Verifica se o CEP existe
            if (dados.erro) {
                alert('CEP não encontrado!');
                return;
            }


            // Preenche os campos com o endereço
            inputRua.value = dados.logradouro;
            inputBairro.value = dados.bairro;
            inputCidade.value = dados.localidade;
            inputEstado.value = dados.uf;


        })


        // Mostra mensagem caso ocorra algum erro
        .catch(() => {
            alert('Erro ao buscar o CEP. Tente novamente.');
        });
});


/* =====================================
   ENVIO DO FORMULÁRIO
===================================== */


form.addEventListener('submit', (event) => {


    // Impede que a página recarregue
    event.preventDefault();


    // Exibe mensagem de sucesso
    alert('dados enviados com sucesso');


    // Limpa os campos do formulário
    form.reset();
});