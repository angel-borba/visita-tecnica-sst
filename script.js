// 1. SALVAMENTO AUTOMÁTICO DOS DADOS DO TÉCNICO
const inputNomeTecnico = document.getElementById('nomeTecnico');
const inputRegistroTecnico = document.getElementById('registroTecnico');
const inputAcompanhante = document.getElementById('nomeAcompanhante');
const labelAssinatura = document.getElementById('labelAssinatura');

window.addEventListener('DOMContentLoaded', () => {
  // Carrega dados salvos
  if (localStorage.getItem('sst_nome_tecnico')) {
    inputNomeTecnico.value = localStorage.getItem('sst_nome_tecnico');
  }
  if (localStorage.getItem('sst_registro_tecnico')) {
    inputRegistroTecnico.value = localStorage.getItem('sst_registro_tecnico');
  }

  // Define data de hoje por padrão
  document.getElementById('dataVisita').valueAsDate = new Date();

  // Inicia com 1 função na tela
  adicionarFuncao();
});

// Salva toda vez que o técnico digitar algo
inputNomeTecnico.addEventListener('input', () => {
  localStorage.setItem('sst_nome_tecnico', inputNomeTecnico.value);
});

inputRegistroTecnico.addEventListener('input', () => {
  localStorage.setItem('sst_registro_tecnico', inputRegistroTecnico.value);
});

// Atualiza o nome embaixo da linha de assinatura
inputAcompanhante.addEventListener('input', () => {
  labelAssinatura.textContent = inputAcompanhante.value || 'Responsável pela Empresa';
});

// 2. ADICIONAR E REMOVER FUNÇÕES
let contadorFuncoes = 0;

function adicionarFuncao() {
  contadorFuncoes++;
  const container = document.getElementById('listaFuncoes');

  const div = document.createElement('div');
  div.className = 'funcao-item';
  div.id = `funcao-${contadorFuncoes}`;

  div.innerHTML = `
    <div class="funcao-header">
      <h3>Função #${contadorFuncoes}</h3>
      <button type="button" class="btn-remover no-print" onclick="removerFuncao('funcao-${contadorFuncoes}')">Remover</button>
    </div>

    <div class="form-group">
      <label>Nome da Função *</label>
      <input type="text" placeholder="Ex: Operador de Empilhadeira, Soldador, Auxiliar...">
    </div>

    <div class="form-group">
      <label>EPIs Utilizados (Equipamentos de Proteção Individual)</label>
      <textarea placeholder="Ex: Capacete, protetor auricular, botina de segurança, luva vaqueta..."></textarea>
    </div>

    <div class="form-group">
      <label>EPCs Existentes (Equipamentos de Proteção Coletiva)</label>
      <textarea placeholder="Ex: Extintor, sinalização de segurança, exaustor, guarda-corpo..."></textarea>
    </div>

    <div class="form-group">
      <label>Máquinas e Equipamentos que utiliza</label>
      <textarea placeholder="Ex: Serra circular, empilhadeira, furadeira de bancada..."></textarea>
    </div>

    <div class="checkbox-group">
      <input type="checkbox" id="motorista-${contadorFuncoes}" onchange="toggleVeiculo(${contadorFuncoes})">
      <label for="motorista-${contadorFuncoes}" style="margin:0;">O trabalhador exerce função de motorista / dirige veículos?</label>
    </div>

    <div class="campo-veiculo" id="box-veiculo-${contadorFuncoes}">
      <label>Qual veículo utiliza? (Modelo / Tipo / Placa)</label>
      <input type="text" placeholder="Ex: Caminhão Baú VW Delivery - Placa ABC-1234">
    </div>
  `;

  container.appendChild(div);
}

function removerFuncao(id) {
  const elemento = document.getElementById(id);
  if (elemento) {
    elemento.remove();
  }
}

function toggleVeiculo(id) {
  const checkbox = document.getElementById(`motorista-${id}`);
  const boxVeiculo = document.getElementById(`box-veiculo-${id}`);
  boxVeiculo.style.display = checkbox.checked ? 'block' : 'none';
}

// 3. QUADRO DE ASSINATURA (MOUSE E TOUCH)
const canvas = document.getElementById('quadroAssinatura');
const ctx = canvas.getContext('2d');
let desenhando = false;

ctx.lineWidth = 2.5;
ctx.lineCap = 'round';
ctx.strokeStyle = '#000';

function pegarPosicao(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  if (e.touches && e.touches.length > 0) {
    return {
      x: (e.touches[0].clientX - rect.left) * scaleX,
      y: (e.touches[0].clientY - rect.top) * scaleY
    };
  }
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

function iniciarDesenho(e) {
  desenhando = true;
  const pos = pegarPosicao(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function desenhar(e) {
  if (!desenhando) return;
  e.preventDefault();
  const pos = pegarPosicao(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

function pararDesenho() {
  desenhando = false;
}

// Eventos Mouse
canvas.addEventListener('mousedown', iniciarDesenho);
canvas.addEventListener('mousemove', desenhar);
canvas.addEventListener('mouseup', pararDesenho);
canvas.addEventListener('mouseout', pararDesenho);

// Eventos Touch (Celular/Tablet)
canvas.addEventListener('touchstart', iniciarDesenho, { passive: false });
canvas.addEventListener('touchmove', desenhar, { passive: false });
canvas.addEventListener('touchend', pararDesenho);

function limparAssinatura() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// 4. GERAR PDF / IMPRIMIR
function gerarRelatorio() {
  window.print();
}
// 5. ALTERNAR ENTRE MODO ESCURO E MODO CLARO
const btnTema = document.getElementById('btnTema');

function alternarTema() {
  document.body.classList.toggle('dark-mode');
  const modoEscuroAtivo = document.body.classList.contains('dark-mode');

  btnTema.textContent = modoEscuroAtivo ? '☀️ Modo Claro' : '🌙 Modo Escuro';
  localStorage.setItem('sst_tema_escuro', modoEscuroAtivo ? 'true' : 'false');
}

// Mantém o tema escolhido salvo ao recarregar a página
if (localStorage.getItem('sst_tema_escuro') === 'true') {
  document.body.classList.add('dark-mode');
  if (btnTema) {
    btnTema.textContent = '☀️ Modo Claro';
  }
}
