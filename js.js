const form = document.getElementById('cepForm');
    const cepInput = document.getElementById('cepInput');
    const errorMsg = document.getElementById('errorMsg');
    const ruaSpan = document.getElementById('rua');
    const bairroSpan = document.getElementById('bairro');
    const cidadeSpan = document.getElementById('cidade');
    const estadoSpan = document.getElementById('estado');

    form.addEventListener('submit', function(event) {
      event.preventDefault();
      errorMsg.textContent = '';
      ruaSpan.textContent = '';
      bairroSpan.textContent = '';
      cidadeSpan.textContent = '';
      estadoSpan.textContent = '';

      const cep = cepInput.value.trim();

      if (!/^\d{8}$/.test(cep)) {
        errorMsg.textContent = 'Por favor, digite um CEP válido com 8 números.';
        return;
      }

      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => {
          if (!response.ok) throw new Error('Erro na consulta do CEP');
          return response.json();
        })
        .then(data => {
          if (data.erro) {
            errorMsg.textContent = 'CEP não encontrado.';
            return;
          }
          ruaSpan.textContent = data.logradouro || '-';
          bairroSpan.textContent = data.bairro || '-';
          cidadeSpan.textContent = data.localidade || '-';
          estadoSpan.textContent = data.uf || '-';
        })
        .catch(() => {
          errorMsg.textContent = 'Erro ao consultar o CEP. Tente novamente.';
        });
    });
