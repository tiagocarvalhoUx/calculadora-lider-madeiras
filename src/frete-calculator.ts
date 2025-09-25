// src/frete-calculator.ts

// --- TYPE DEFINITIONS ---

interface Caminhao {
    nome: string;
    capacidade: number; // kg
    tarifa: number; // R$/km
    icon: string;
}

interface Caminhoes {
    [key: string]: Caminhao;
}

interface Densidades {
    [key: string]: number;
}

interface DOMelements {
    form: HTMLFormElement;
    cepOrigem: HTMLInputElement;
    cepDestino: HTMLInputElement;
    tipoMadeira: HTMLSelectElement;
    espessura: HTMLInputElement;
    largura: HTMLInputElement;
    comprimento: HTMLInputElement;
    quantidade: HTMLInputElement;
    densidade: HTMLInputElement;
    tipoCaminhao: HTMLSelectElement;
    caminhaoInfo: HTMLDivElement;
    distanciaManual: HTMLInputElement;
    distanciaManualDiv: HTMLDivElement;
    distanciaManualBtn: HTMLButtonElement;
    limparBtn: HTMLButtonElement;
    loadingDiv: HTMLDivElement;
    errorDiv: HTMLDivElement;
    errorMessage: HTMLParagraphElement;
    resultadosDiv: HTMLDivElement;
    estadoInicial: HTMLDivElement;
    volumePorPeca: HTMLSpanElement;
    volumeTotal: HTMLSpanElement;
    pesoTotal: HTMLSpanElement;
    distanciaKm: HTMLSpanElement;
    caminhaoRecomendado: HTMLDivElement;
    custoTotal: HTMLDivElement;
    detalheCusto: HTMLDivElement;
    opcoesCaminhoes: HTMLDivElement;
    avisosDiv: HTMLDivElement;
}

interface ResultadoCalculo {
    volumePorPeca: number;
    volumeTotal: number;
    peso: number;
    distancia: number;
    caminhaoRecomendado: OpcaoCaminhao;
    opcoesCaminhoes: OpcaoCaminhao[];
    custo: number;
    dados: DadosFormulario;
}

interface DadosFormulario {
    cepOrigem: string;
    cepDestino: string;
    tipoMadeira: string;
    tipoCaminhao: string;
    espessura: number;
    largura: number;
    comprimento: number;
    quantidade: number;
    densidade: number;
}

interface OpcaoCaminhao extends Caminhao {
    key: string;
    adequado: boolean;
    viagens: number;
    motivos: string[];
}


// --- CONSTANTS ---

const CAMINHOES: Caminhoes = {
    carreta_ls: { nome: 'Carreta LS', capacidade: 32000, tarifa: 7.50, icon: 'fas fa-truck' },
    carreta_vanderleia: { nome: 'Carreta Vanderleia', capacidade: 38000, tarifa: 8.50, icon: 'fas fa-truck' },
    bitrem: { nome: 'Bitrem', capacidade: 40000, tarifa: 8.50, icon: 'fas fa-truck-moving' }
};

const DENSIDADES: Densidades = {
    madeira_verde: 1000,
    madeira_seca: 500,
    madeira_murcha: 800
};

// --- DOM ELEMENTS ---

let elements: DOMelements;

// --- CORE FUNCTIONS ---

function setupEventListeners(): void {
    elements.cepOrigem.addEventListener('input', aplicarMascaraCEP);
    elements.cepDestino.addEventListener('input', aplicarMascaraCEP);
    elements.tipoMadeira.addEventListener('change', atualizarDensidade);
    elements.tipoCaminhao.addEventListener('change', atualizarInfoCaminhao);
    elements.form.addEventListener('submit', calcularFrete);
    elements.limparBtn.addEventListener('click', limparFormulario);
    elements.distanciaManualBtn.addEventListener('click', toggleDistanciaManual);
}

function aplicarMascaraCEP(e: Event): void {
    const target = e.target as HTMLInputElement;
    let value = target.value.replace(/\D/g, '');
    if (value.length > 5) {
        value = value.replace(/^(\d{5})(\d)/, '$1-$2');
    }
    target.value = value;
}

function atualizarDensidade(): void {
    const tipo = elements.tipoMadeira.value;
    let densidade = '';
    if (DENSIDADES[tipo]) {
        densidade = DENSIDADES[tipo].toString();
    }
    elements.densidade.value = densidade;
    atualizarInfoCaminhao();
}

function atualizarInfoCaminhao(): void {
    const tipoCaminhao = elements.tipoCaminhao.value;
    const tipoMadeira = elements.tipoMadeira.value;
    const infoDiv = elements.caminhaoInfo;

    if (!tipoCaminhao) {
        infoDiv.classList.add('hidden');
        return;
    }

    const caminhao = CAMINHOES[tipoCaminhao];
    let classe = 'bg-blue-50 border-blue-200 text-blue-800';
    let icone = 'fas fa-info-circle';
    let mensagem = `Capacidade: ${(caminhao.capacidade / 1000).toFixed(0)}t | Tarifa: R$ ${caminhao.tarifa.toFixed(2)}/km`;

    if (tipoCaminhao === 'bitrem' && tipoMadeira !== 'madeira_verde' && tipoMadeira !== '') {
        classe = 'bg-red-50 border-red-200 text-red-800';
        icone = 'fas fa-exclamation-triangle';
        mensagem = `⚠️ ATENÇÃO: Bitrem é recomendado apenas para Madeira Verde. Para madeira seca, será limitado a 70m³.`;
    } else if (tipoMadeira === 'madeira_seca') {
        classe = 'bg-yellow-50 border-yellow-200 text-yellow-800';
        icone = 'fas fa-info-circle';
        mensagem += ` | Limite para madeira seca: 70m³ por viagem`;
    }

    infoDiv.className = `mt-2 p-3 rounded-lg border text-sm ${classe}`;
    infoDiv.innerHTML = `<i class="${icone} mr-1"></i>${mensagem}`;
    infoDiv.classList.remove('hidden');
}

function validarCEP(cep: string): boolean {
    return /^\d{5}-?\d{3}$/.test(cep);
}

function toggleDistanciaManual(): void {
    elements.distanciaManualDiv.classList.toggle('hidden');
    if (!elements.distanciaManualDiv.classList.contains('hidden')) {
        elements.distanciaManual.focus();
    } else {
        elements.distanciaManual.value = '';
    }
}

function limparFormulario(): void {
    elements.form.reset();
    elements.distanciaManualDiv.classList.add('hidden');
    hideError();
    hideResults();
    showEstadoInicial();
    atualizarDensidade();
    atualizarInfoCaminhao();
}

async function getDistanceByCEP(origemCEP: string, destinoCEP: string): Promise<number> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const origem = parseInt(origemCEP.replace(/\D/g, ''));
    const destino = parseInt(destinoCEP.replace(/\D/g, ''));
    const distancia = Math.abs(origem - destino) / 1000 + Math.random() * 200 + 50;
    return Math.round(distancia);
}

function calcularVolume(espessura: number, largura: number, comprimento: number, quantidade: number): { volumePorPeca: number, volumeTotal: number } {
    const volumePorPeca = (espessura / 1000) * (largura / 100) * comprimento;
    const volumeTotal = volumePorPeca * quantidade;
    return { volumePorPeca, volumeTotal };
}

function calcularPeso(volumeTotal: number, densidade: number): number {
    return volumeTotal * densidade;
}

function selecionarCaminhao(peso: number, volume: number, tipoMadeira: string): OpcaoCaminhao[] {
    const caminhoes = Object.entries(CAMINHOES);
    let opcoes: OpcaoCaminhao[] = [];

    for (const [key, caminhao] of caminhoes) {
        let viagens = 1;
        const motivos: string[] = [];

        if (peso > caminhao.capacidade) {
            viagens = Math.ceil(peso / caminhao.capacidade);
            motivos.push(`Excede capacidade (${viagens} viagens necessárias)`);
        }

        if (tipoMadeira === 'madeira_seca' && volume > 70) {
            const viagensVolume = Math.ceil(volume / 70);
            viagens = Math.max(viagens, viagensVolume);
            motivos.push(`Volume excede 70m³ (${viagensVolume} viagens por volume)`);
        }

        if (key === 'bitrem' && tipoMadeira !== 'madeira_verde' && volume > 70) {
            const viagensVolume = Math.ceil(volume / 70);
            viagens = Math.max(viagens, viagensVolume);
            motivos.push(`Bitrem com madeira não verde: máximo 70m³ por viagem`);
        }

        opcoes.push({
            key,
            ...caminhao,
            adequado: true, // Adequado é sempre true, mas o número de viagens indica a necessidade
            viagens,
            motivos
        });
    }

    opcoes.sort((a, b) => (a.tarifa * a.viagens) - (b.tarifa * b.viagens));
    return opcoes;
}

async function calcularFrete(e: Event): Promise<void> {
    e.preventDefault();
    try {
        if (!validarFormulario()) return;

        showLoading();
        hideError();
        hideResults();

        const dados = coletarDados();
        let distancia: number;
        if (elements.distanciaManual.value) {
            distancia = parseFloat(elements.distanciaManual.value);
        } else {
            distancia = await getDistanceByCEP(dados.cepOrigem, dados.cepDestino);
        }

        const { volumePorPeca, volumeTotal } = calcularVolume(dados.espessura, dados.largura, dados.comprimento, dados.quantidade);
        const peso = calcularPeso(volumeTotal, dados.densidade);
        const caminhaoSelecionado = CAMINHOES[dados.tipoCaminhao];
        let viagens = 1;
        const motivos: string[] = [];

        if (peso > caminhaoSelecionado.capacidade) {
            viagens = Math.ceil(peso / caminhaoSelecionado.capacidade);
            motivos.push(`Peso excede capacidade (${viagens} viagens por peso)`);
        }

        if ((dados.tipoMadeira === 'madeira_seca' || (dados.tipoCaminhao === 'bitrem' && dados.tipoMadeira !== 'madeira_verde')) && volumeTotal > 70) {
            const viagensVolume = Math.ceil(volumeTotal / 70);
            viagens = Math.max(viagens, viagensVolume);
            motivos.push(`Volume limitado a 70m³ por viagem (${viagensVolume} viagens)`);
        }

        const caminhaoFinal: OpcaoCaminhao = { ...caminhaoSelecionado, key: dados.tipoCaminhao, viagens, motivos, adequado: true };
        const opcoesCaminhoes = selecionarCaminhao(peso, volumeTotal, dados.tipoMadeira);
        const custo = caminhaoFinal.tarifa * distancia * viagens;

        hideLoading();
        exibirResultados({ volumePorPeca, volumeTotal, peso, distancia, caminhaoRecomendado: caminhaoFinal, opcoesCaminhoes, custo, dados });

    } catch (error) {
        hideLoading();
        showError('Erro ao calcular frete: ' + (error instanceof Error ? error.message : String(error)));
    }
}

function validarFormulario(): boolean {
    const erros: string[] = [];
    if (!validarCEP(elements.cepOrigem.value)) erros.push('CEP de origem inválido');
    if (!validarCEP(elements.cepDestino.value)) erros.push('CEP de destino inválido');
    if (!elements.tipoMadeira.value) erros.push('Selecione o tipo de produto');
    if (!elements.tipoCaminhao.value) erros.push('Selecione o tipo de caminhão');
    if (!elements.espessura.value || parseFloat(elements.espessura.value) <= 0) erros.push('Espessura deve ser maior que 0');
    if (!elements.largura.value || parseFloat(elements.largura.value) <= 0) erros.push('Largura deve ser maior que 0');
    if (!elements.comprimento.value || parseFloat(elements.comprimento.value) <= 0) erros.push('Comprimento deve ser maior que 0');
    if (!elements.quantidade.value || parseInt(elements.quantidade.value) <= 0) erros.push('Quantidade deve ser maior que 0');
    if (!elements.densidade.value || parseFloat(elements.densidade.value) < 100) erros.push('Densidade deve ser maior que 100 kg/m³');

    if (erros.length > 0) {
        showError(erros.join('; '));
        return false;
    }
    return true;
}

function coletarDados(): DadosFormulario {
    return {
        cepOrigem: elements.cepOrigem.value,
        cepDestino: elements.cepDestino.value,
        tipoMadeira: elements.tipoMadeira.value,
        tipoCaminhao: elements.tipoCaminhao.value,
        espessura: parseFloat(elements.espessura.value),
        largura: parseFloat(elements.largura.value),
        comprimento: parseFloat(elements.comprimento.value),
        quantidade: parseInt(elements.quantidade.value),
        densidade: parseFloat(elements.densidade.value)
    };
}

// --- UI FUNCTIONS ---

function exibirResultados(resultado: ResultadoCalculo): void {
    elements.volumePorPeca.textContent = resultado.volumePorPeca.toFixed(4) + ' m³';
    elements.volumeTotal.textContent = resultado.volumeTotal.toFixed(2) + ' m³';
    elements.pesoTotal.textContent = resultado.peso.toLocaleString('pt-BR') + ' kg';
    elements.distanciaKm.textContent = resultado.distancia + ' km';

    const caminhaoRec = resultado.caminhaoRecomendado;
    elements.caminhaoRecomendado.innerHTML = `
        <div class="flex items-center mb-2">
            <i class="${caminhaoRec.icon} text-green-600 mr-2"></i>
            <span class="font-medium">${caminhaoRec.nome}</span>
            <span class="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">Selecionado</span>
        </div>
        <div class="text-gray-600">Tarifa: R$ ${caminhaoRec.tarifa.toFixed(2)}/km</div>
        ${caminhaoRec.viagens > 1 ? `<div class="text-orange-600 font-medium mt-1">${caminhaoRec.viagens} viagens necessárias</div>` : ''}
        ${caminhaoRec.motivos.length > 0 ? `<div class="mt-2 text-sm text-amber-700 bg-amber-50 p-2 rounded"><i class="fas fa-info-circle mr-1"></i> ${caminhaoRec.motivos.join(' | ')}</div>` : ''}`;

    elements.custoTotal.textContent = 'R$ ' + resultado.custo.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    elements.detalheCusto.textContent = `${caminhaoRec.viagens} viagem${caminhaoRec.viagens > 1 ? 's' : ''} × R$ ${caminhaoRec.tarifa.toFixed(2)}/km × ${resultado.distancia}km`;

    elements.opcoesCaminhoes.innerHTML = `<div class="mb-3 text-sm text-gray-600"><i class="fas fa-lightbulb mr-1"></i> Comparação de custos:</div>` +
        resultado.opcoesCaminhoes.map(opcao => {
            const isSelected = opcao.key === resultado.dados.tipoCaminhao;
            const custoOpcao = opcao.tarifa * resultado.distancia * opcao.viagens;
            return `
            <div class="flex justify-between items-center p-3 border rounded-lg ${isSelected ? 'border-green-500 bg-green-50 ring-2 ring-green-200' : 'border-gray-200 bg-gray-50'}">
                <div class="flex items-center">
                    <i class="${opcao.icon} ${isSelected ? 'text-green-600' : 'text-gray-600'} mr-2"></i>
                    <div>
                        <div class="font-medium ${isSelected ? 'text-green-800' : 'text-gray-800'}">${opcao.nome} ${isSelected ? ' ✓' : ''}</div>
                        <div class="text-xs text-gray-500">Capacidade: ${(opcao.capacidade / 1000).toFixed(0)}t</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-medium">R$ ${custoOpcao.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    <div class="text-xs text-gray-500">${opcao.viagens > 1 ? `${opcao.viagens} viagens` : `R$ ${opcao.tarifa.toFixed(2)}/km`}</div>
                </div>
            </div>`;
        }).join('');

    const avisos: { tipo: 'warning' | 'danger', texto: string }[] = [];
    if (resultado.dados.tipoMadeira === 'madeira_seca' && resultado.volumeTotal > 70) {
        avisos.push({ tipo: 'warning', texto: `Volume de madeira seca excede 70m³. Será necessário fracionamento em múltiplas viagens.` });
    }
    if (resultado.peso > 40000) {
        avisos.push({ tipo: 'danger', texto: `Peso total excede capacidade máxima de 40t. Múltiplas viagens são obrigatórias.` });
    }

    if (avisos.length > 0) {
        elements.avisosDiv.classList.remove('hidden');
        elements.avisosDiv.innerHTML = avisos.map(aviso => `
            <div class="p-4 rounded-lg ${aviso.tipo === 'warning' ? 'bg-yellow-50 border-l-4 border-yellow-400' : 'bg-red-50 border-l-4 border-red-400'}">
                <div class="flex items-center">
                    <i class="fas ${aviso.tipo === 'warning' ? 'fa-exclamation-triangle text-yellow-600' : 'fa-exclamation-circle text-red-600'} mr-2"></i>
                    <p class="${aviso.tipo === 'warning' ? 'text-yellow-800' : 'text-red-800'}">${aviso.texto}</p>
                </div>
            </div>`).join('');
    } else {
        elements.avisosDiv.classList.add('hidden');
    }

    showResults();
}

function showLoading(): void {
    elements.loadingDiv.classList.remove('hidden');
    elements.estadoInicial.classList.add('hidden');
}

function hideLoading(): void {
    elements.loadingDiv.classList.add('hidden');
}

function showError(message: string): void {
    elements.errorMessage.textContent = message;
    elements.errorDiv.classList.remove('hidden');
    elements.estadoInicial.classList.add('hidden');
}

function hideError(): void {
    elements.errorDiv.classList.add('hidden');
}

function showResults(): void {
    elements.resultadosDiv.classList.remove('hidden');
    elements.estadoInicial.classList.add('hidden');
}

function hideResults(): void {
    elements.resultadosDiv.classList.add('hidden');
}

function showEstadoInicial(): void {
    elements.estadoInicial.classList.remove('hidden');
}

// --- INITIALIZATION ---

export function setupFreteCalculator(): void {
    elements = {
        form: document.getElementById('freteForm') as HTMLFormElement,
        cepOrigem: document.getElementById('cepOrigemInput') as HTMLInputElement,
        cepDestino: document.getElementById('cepDestinoInput') as HTMLInputElement,
        tipoMadeira: document.getElementById('tipoMadeiraSelect') as HTMLSelectElement,
        espessura: document.getElementById('espessuraInput') as HTMLInputElement,
        largura: document.getElementById('larguraInput') as HTMLInputElement,
        comprimento: document.getElementById('comprimentoInput') as HTMLInputElement,
        quantidade: document.getElementById('quantidadeInput') as HTMLInputElement,
        densidade: document.getElementById('densidadeInput') as HTMLInputElement,
        tipoCaminhao: document.getElementById('tipoCaminhaoSelect') as HTMLSelectElement,
        caminhaoInfo: document.getElementById('caminhaoInfo') as HTMLDivElement,
        distanciaManual: document.getElementById('distanciaManualInput') as HTMLInputElement,
        distanciaManualDiv: document.getElementById('distanciaManualDiv') as HTMLDivElement,
        distanciaManualBtn: document.getElementById('distanciaManualBtn') as HTMLButtonElement,
        limparBtn: document.getElementById('limparBtn') as HTMLButtonElement,
        loadingDiv: document.getElementById('loadingDiv') as HTMLDivElement,
        errorDiv: document.getElementById('errorDiv') as HTMLDivElement,
        errorMessage: document.getElementById('errorMessage') as HTMLParagraphElement,
        resultadosDiv: document.getElementById('resultadosDiv') as HTMLDivElement,
        estadoInicial: document.getElementById('estadoInicial') as HTMLDivElement,
        volumePorPeca: document.getElementById('volumePorPeca') as HTMLSpanElement,
        volumeTotal: document.getElementById('volumeTotal') as HTMLSpanElement,
        pesoTotal: document.getElementById('pesoTotal') as HTMLSpanElement,
        distanciaKm: document.getElementById('distanciaKm') as HTMLSpanElement,
        caminhaoRecomendado: document.getElementById('caminhaoRecomendado') as HTMLDivElement,
        custoTotal: document.getElementById('custoTotal') as HTMLDivElement,
        detalheCusto: document.getElementById('detalheCusto') as HTMLDivElement,
        opcoesCaminhoes: document.getElementById('opcoesCaminhoes') as HTMLDivElement,
        avisosDiv: document.getElementById('avisosDiv') as HTMLDivElement,
    };
    setupEventListeners();
}
