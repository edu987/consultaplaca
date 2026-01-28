console.log('✅ consulta.js carregado');

document.addEventListener('DOMContentLoaded', () => {
  const botao = document.getElementById('btnConsultar');

  if (!botao) {
    console.error('❌ Botão NÃO encontrado');
    return;
  }

  botao.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('🚀 BOTÃO CLICADO');
    consultarPlaca();
  });
});

function consultarPlaca() {
  const placa = document.getElementById('placa').value.trim();
  if (!placa) {
    alert('Digite a placa do veículo!');
    return;
  }

  // URL da sua API (substitua pelo seu endpoint real)
  const API_URL = `https://pseudocatholically-hoodwinkable-arlinda.ngrok-free.dev/consulta?placa=${placa}`;

  fetch(API_URL, {
    headers: { 'ngrok-skip-browser-warning': 'true' }
  })
    .then(res => res.json())
    .then(data => {
      console.log('RETORNO API:', data);

      // Junta todas as tabelas em um array único
      const tabelas = [
        ...(data.encontrado_em?.JBRVeiculos || []),
        ...(data.encontrado_em?.veiculoBin || []),
        ...(data.encontrado_em?.veiculokm || []),
        ...(data.encontrado_em?.veiculoprop || []),
        ...(data.encontrado_em?.Emplacamento || []),
		...(data.encontrado_em?.BV_DETRAN || []),
        ...(data.encontrado_em?.consultas || []).map(c => c.dados)
      ];

      if (tabelas.length === 0) {
        alert('Nenhum dado encontrado para esta placa!');
        return;
      }

      // Função auxiliar para pegar o primeiro valor disponível
      const pegarValor = (campos) => {
        for (let c of campos) {
          if (c !== null && c !== undefined && c !== '') return c;
        }
        return '';
      };

      // Agora preenchemos os campos do DUT
      document.getElementById('dut-placa').value = pegarValor(tabelas.map(t => t.placa || t.PLACA));
      document.getElementById('dut-chassi').value = pegarValor(tabelas.map(t => t.chassi || t.CHASSI));
      document.getElementById('dut-motor').value = pegarValor(tabelas.map(t => t.numeroMotor || t.NUM_MOTOR));
      document.getElementById('dut-renavam').value = pegarValor(tabelas.map(t => t.codigoRenavam || t.RENAVAM || t.renavan));
      document.getElementById('dut-ano-fab').value = pegarValor(tabelas.map(t => t.anoFabricacao || t.ANO_FABRICACAO));
      document.getElementById('dut-ano-mod').value = pegarValor(tabelas.map(t => t.anoModelo || t.ANO_MODELO));
      document.getElementById('dut-uf').value = pegarValor(tabelas.map(t => t.ufJurisdicao || t.UF_JURISDICAO || t.UF_FATURADO|| t.estado));
      document.getElementById('dut-categoria').value = pegarValor(tabelas.map(t => t.descricaoCategoria || t.codigoCategoria));
      document.getElementById('dut-especie').value = pegarValor(tabelas.map(t => t.descricaoEspecieVeiculo || t.COD_ESP_VEIC || t.codigoEspecieVeiculo));
      document.getElementById('dut-tipo').value = pegarValor(tabelas.map(t => t.descricaoTipoVeiculo || t.COD_TIPO_VEICULO || t.codigoTipoVeiculo));
      document.getElementById('dut-combustivel').value = pegarValor(tabelas.map(t => t.descricaoCombustivel || t.COD_COMBUSTIVEL || t.codigoCombustivel|| t.combu));
      document.getElementById('dut-modelo').value = pegarValor(tabelas.map(t => t.descricaoMarcaModelo || t.marca_modelo || t.COD_MARCA_MODELO));
      document.getElementById('dut-marca').value = pegarValor(tabelas.map(t => t.descricaoMarcaModelo || t.marca_modelo || t.COD_MARCA_MODELO));
      document.getElementById('dut-cor').value = pegarValor(tabelas.map(t => t.descricaoCor || t.cor_veiculo || t.COD_COR_PREDOMINANTE));
      document.getElementById('dut-proprietario').value = pegarValor(tabelas.map(t => t.nomeProprietario || t.NOME || t.numeroIdentificacaoProprietario|| t.propri));
	  document.getElementById('dut-cpf').value = pegarValor(tabelas.map(t => t.cpfProprietario || t.cpf_proprietario || t.cpf || t.CPF || t.documento || t.cpfCnpj || t.cpf_cnpj || t.numeroIdentificacaoProprietario));
      document.getElementById('dut-municipio').value = pegarValor(tabelas.map(t => t.descricaoMunicipioEmplacamento || t.municipio || t.CIDADE|| t.cidade));
    })
    .catch(err => {
      console.error('Erro ao consultar API:', err);
      alert('Erro ao consultar a placa. Verifique o endpoint da API.');
    });
}
