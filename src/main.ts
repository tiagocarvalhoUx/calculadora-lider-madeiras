import './style.css';
import { setupFreteCalculator } from './frete-calculator';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div class="container mx-auto px-4 py-8 max-w-6xl">
    <!-- Header -->
    <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
            <i class="fas fa-truck text-green-600 mr-3"></i>
            Calculadora de Frete
        </h1>
        <p class="text-gray-600">Transporte de Madeira - Cálculo Preciso e Rápido</p>
    </div>

    <!-- Seção Opções de Entrega -->
    <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">
            <i class="fas fa-shipping-fast text-blue-600 mr-2"></i>
            Opções de Entrega - Tipos de Caminhões
        </h2>
        
        <div class="grid md:grid-cols-3 gap-6">
            <!-- Carreta LS -->
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
                <div class="flex items-center mb-3">
                    <i class="fas fa-truck text-blue-600 text-2xl mr-3"></i>
                    <div>
                        <h3 class="font-semibold text-blue-800">Carreta LS</h3>
                        <p class="text-sm text-blue-600">Opção Econômica</p>
                    </div>
                </div>
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Capacidade:</span>
                        <span class="font-medium text-blue-800">32 toneladas</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Tarifa:</span>
                        <span class="font-medium text-blue-800">R$ 7,50/km</span>
                    </div>
                    <div class="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-700">
                        <i class="fas fa-info-circle mr-1"></i>
                        Ideal para cargas leves a médias
                    </div>
                </div>
            </div>

            <!-- Carreta Vanderleia -->
            <div class="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                <div class="flex items-center mb-3">
                    <i class="fas fa-truck text-green-600 text-2xl mr-3"></i>
                    <div>
                        <h3 class="font-semibold text-green-800">Carreta Vanderleia</h3>
                        <p class="text-sm text-green-600">Capacidade Média</p>
                    </div>
                </div>
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Capacidade:</span>
                        <span class="font-medium text-green-800">38 toneladas</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Tarifa:</span>
                        <span class="font-medium text-green-800">R$ 8,50/km</span>
                    </div>
                    <div class="mt-3 p-2 bg-green-100 rounded text-xs text-green-700">
                        <i class="fas fa-info-circle mr-1"></i>
                        Boa relação custo-benefício
                    </div>
                </div>
            </div>

            <!-- Bitrem -->
            <div class="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4">
                <div class="flex items-center mb-3">
                    <i class="fas fa-truck-moving text-purple-600 text-2xl mr-3"></i>
                    <div>
                        <h3 class="font-semibold text-purple-800">Bitrem</h3>
                        <p class="text-sm text-purple-600">Alta Capacidade</p>
                    </div>
                </div>
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Capacidade:</span>
                        <span class="font-medium text-purple-800">40 toneladas</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Tarifa:</span>
                        <span class="font-medium text-purple-800">R$ 8,50/km</span>
                    </div>
                    <div class="mt-3 space-y-1">
                        <div class="p-2 bg-green-100 rounded text-xs text-green-700">
                            <i class="fas fa-check-circle mr-1"></i>
                            <strong>Madeira Verde:</strong> Até 40t
                        </div>
                        <div class="p-2 bg-yellow-100 rounded text-xs text-yellow-700">
                            <i class="fas fa-exclamation-triangle mr-1"></i>
                            <strong>Madeira Seca:</strong> Máximo 70m³
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Regras Especiais -->
        <div class="mt-6 bg-gray-50 rounded-lg p-4">
            <h4 class="font-semibold text-gray-800 mb-3">
                <i class="fas fa-rules text-amber-600 mr-2"></i>
                Regras Especiais de Transporte
            </h4>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
                <div class="bg-green-100 p-3 rounded border-l-4 border-green-400">
                    <div class="font-medium text-green-800 mb-1">
                        <i class="fas fa-leaf text-green-600 mr-1"></i>
                        Madeira Verde
                    </div>
                    <p class="text-green-700">
                        Permite utilizar toda a capacidade do Bitrem (40 toneladas) devido ao maior peso específico.
                    </p>
                </div>
                <div class="bg-yellow-100 p-3 rounded border-l-4 border-yellow-400">
                    <div class="font-medium text-yellow-800 mb-1">
                        <i class="fas fa-cube text-yellow-600 mr-1"></i>
                        Madeira Seca
                    </div>
                    <p class="text-yellow-700">
                        Limitada por volume: máximo 70m³ por viagem, independente do peso da carga.
                    </p>
                </div>
            </div>
        </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-8">
        <!-- Formulário -->
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">
                <i class="fas fa-calculator text-blue-600 mr-2"></i>
                Dados da Carga
            </h2>

            <form id="freteForm" class="space-y-6">
                <!-- CEPs -->
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-map-marker-alt text-red-500 mr-1"></i>
                            CEP Origem
                        </label>
                        <input type="text" id="cepOrigemInput" 
                               placeholder="00000-000" 
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                               maxlength="9" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-map-marker-alt text-green-500 mr-1"></i>
                            CEP Destino
                        </label>
                        <input type="text" id="cepDestinoInput" 
                               placeholder="00000-000" 
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                               maxlength="9" required>
                    </div>
                </div>

                <!-- Tipo de Madeira -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        <i class="fas fa-tree text-amber-600 mr-1"></i>
                        Tipo de Produto
                    </label>
                    <select id="tipoMadeiraSelect" 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                        <option value="">Selecione o tipo...</option>
                        <option value="tabuas_prancha_30">Tábuas/Prancha 30 cm</option>
                        <option value="tabua_28">Tábua 28 cm</option>
                        <option value="tabua_27">Tábua 27 cm</option>
                        <option value="tabua_25">Tábua 25 cm</option>
                        <option value="tabua_20">Tábua 20 cm</option>
                        <option value="tabua_15">Tábua 15 cm</option>
                        <option value="tabua_10">Tábua 10 cm</option>
                        <option value="vigamento_eucalipto">Vigamento de Eucalipto</option>
                        <option value="madeira_seca">Madeira Seca</option>
                        <option value="madeira_verde">Madeira Verde</option>
                        <option value="madeira_murcha">Madeira Murcha</option>
                    </select>
                </div>

                <!-- Dimensões -->
                <div class="bg-gray-50 p-4 rounded-lg">
                    <h3 class="text-lg font-medium text-gray-800 mb-4">
                        <i class="fas fa-ruler text-purple-600 mr-2"></i>
                        Dimensões
                    </h3>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Espessura (mm)</label>
                            <input type="number" id="espessuraInput" min="1" step="0.1"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Largura (cm)</label>
                            <input type="number" id="larguraInput" min="1" step="0.1"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Comprimento (m)</label>
                            <input type="number" id="comprimentoInput" min="0.1" step="0.1"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Quantidade</label>
                            <input type="number" id="quantidadeInput" min="1" step="1"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                    </div>
                </div>

                <!-- Densidade -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        <i class="fas fa-weight text-orange-600 mr-1"></i>
                        Densidade (kg/m³)
                    </label>
                    <input type="number" id="densidadeInput" min="100" step="50"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                           placeholder="Será preenchido automaticamente">
                </div>

                <!-- Seleção do Tipo de Caminhão -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        <i class="fas fa-truck text-blue-600 mr-1"></i>
                        Escolha o Tipo de Caminhão
                    </label>
                    <select id="tipoCaminhaoSelect" 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                        <option value="">Selecione o caminhão...</option>
                        <option value="carreta_ls">Carreta LS - 32t (R$ 7,50/km)</option>
                        <option value="carreta_vanderleia">Carreta Vanderleia - 38t (R$ 8,50/km)</option>
                        <option value="bitrem">Bitrem - 40t (R$ 8,50/km) - Apenas Madeira Verde</option>
                    </select>
                    <div id="caminhaoInfo" class="mt-2 hidden p-3 rounded-lg text-sm"></div>
                </div>

                <!-- Distância Manual (oculto inicialmente) -->
                <div id="distanciaManualDiv" class="hidden">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        <i class="fas fa-road text-gray-600 mr-1"></i>
                        Distância Manual (km)
                    </label>
                    <input type="number" id="distanciaManualInput" min="1" step="1"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                </div>

                <!-- Botões -->
                <div class="flex flex-col sm:flex-row gap-3">
                    <button type="submit" id="calcularBtn"
                            class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 shadow-lg">
                        <i class="fas fa-calculator mr-2"></i>
                        Calcular Frete
                    </button>
                    <button type="button" id="limparBtn"
                            class="bg-gray-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-600 transition-all duration-200">
                        <i class="fas fa-eraser mr-2"></i>
                        Limpar
                    </button>
                    <button type="button" id="distanciaManualBtn"
                            class="bg-amber-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-600 transition-all duration-200">
                        <i class="fas fa-edit mr-2"></i>
                        Distância Manual
                    </button>
                </div>
            </form>
        </div>

        <!-- Resultados -->
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">
                <i class="fas fa-chart-line text-green-600 mr-2"></i>
                Resultados
            </h2>

            <!-- Loading -->
            <div id="loadingDiv" class="hidden text-center py-8">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p class="text-gray-600">Calculando distância...</p>
            </div>

            <!-- Mensagens de erro -->
            <div id="errorDiv" class="hidden bg-red-50 border-l-4 border-red-400 p-4 rounded-lg mb-4 fade-in">
                <div class="flex items-center">
                    <i class="fas fa-exclamation-circle text-red-400 mr-2"></i>
                    <p id="errorMessage" class="text-red-700"></p>
                </div>
            </div>

            <!-- Resultados -->
            <div id="resultadosDiv" class="hidden space-y-6 fade-in">
                <!-- Resumo da Carga -->
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h3 class="text-lg font-medium text-blue-800 mb-3">
                        <i class="fas fa-box text-blue-600 mr-2"></i>
                        Resumo da Carga
                    </h3>
                    <div class="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span class="text-gray-600">Volume por peça:</span>
                            <span id="volumePorPeca" class="font-medium text-blue-800 ml-2"></span>
                        </div>
                        <div>
                            <span class="text-gray-600">Volume total:</span>
                            <span id="volumeTotal" class="font-medium text-blue-800 ml-2"></span>
                        </div>
                        <div>
                            <span class="text-gray-600">Peso total:</span>
                            <span id="pesoTotal" class="font-medium text-blue-800 ml-2"></span>
                        </div>
                        <div>
                            <span class="text-gray-600">Distância:</span>
                            <span id="distanciaKm" class="font-medium text-blue-800 ml-2"></span>
                        </div>
                    </div>
                </div>

                <!-- Caminhão Recomendado -->
                <div class="bg-green-50 p-4 rounded-lg">
                    <h3 class="text-lg font-medium text-green-800 mb-3">
                        <i class="fas fa-truck text-green-600 mr-2"></i>
                        Caminhão Recomendado
                    </h3>
                    <div id="caminhaoRecomendado" class="text-sm space-y-2"></div>
                </div>

                <!-- Custo Total -->
                <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg text-center">
                    <h3 class="text-lg font-medium text-purple-800 mb-2">
                        <i class="fas fa-dollar-sign text-purple-600 mr-2"></i>
                        Custo Total
                    </h3>
                    <div id="custoTotal" class="text-3xl font-bold text-purple-800"></div>
                    <div id="detalheCusto" class="text-sm text-purple-600 mt-2"></div>
                </div>

                <!-- Opções de Caminhões -->
                <div class="bg-gray-50 p-4 rounded-lg">
                    <h3 class="text-lg font-medium text-gray-800 mb-3">
                        <i class="fas fa-list text-gray-600 mr-2"></i>
                        Opções de Caminhões
                    </h3>
                    <div id="opcoesCaminhoes" class="space-y-3"></div>
                </div>

                <!-- Avisos -->
                <div id="avisosDiv" class="hidden"></div>
            </div>

            <!-- Estado inicial -->
            <div id="estadoInicial" class="text-center py-12 text-gray-500">
                <i class="fas fa-calculator text-4xl mb-4 opacity-50"></i>
                <p>Preencha os dados acima para calcular o frete</p>
            </div>
        </div>
    </div>
</div>
`;

setupFreteCalculator();


