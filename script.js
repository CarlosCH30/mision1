// Variables globales
let originalData = [];
let filteredData = [];
let currentSort = { column: 'totalVentas', direction: 'desc' };
let ventasChart = null;
let rendimientoChart = null;

// Elementos del DOM
const fileInput = document.getElementById('fileInput');
const searchInput = document.getElementById('searchInput');
const rendimientoFilter = document.getElementById('rendimientoFilter');
const tableBody = document.getElementById('tableBody');

// Event listeners
fileInput.addEventListener('change', handleFileUpload);
searchInput.addEventListener('input', filterData);
rendimientoFilter.addEventListener('change', filterData);

// Drag and drop para archivos
const uploadContainer = document.querySelector('.upload-container');
uploadContainer.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadContainer.style.borderColor = '#667eea';
    uploadContainer.style.backgroundColor = '#f8f9ff';
});

uploadContainer.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadContainer.style.borderColor = '#ddd';
    uploadContainer.style.backgroundColor = 'white';
});

uploadContainer.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadContainer.style.borderColor = '#ddd';
    uploadContainer.style.backgroundColor = 'white';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        handleFileUpload();
    }
});

// Manejo de archivo Excel
function handleFileUpload() {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            
            processData(jsonData);
        } catch (error) {
            console.error('Error al procesar el archivo:', error);
            alert('Error al procesar el archivo Excel. Asegúrate de que el archivo tenga el formato correcto.');
        }
    };
    
    reader.readAsArrayBuffer(file);
}

// Procesamiento de datos
function processData(jsonData) {
    // Validar estructura de datos
    if (!jsonData || jsonData.length === 0) {
        alert('El archivo no contiene datos válidos.');
        return;
    }

    // Normalizar nombres de columnas
    originalData = jsonData.map(row => {
        const representante = row.Representante || row.representante || row.REPRESENTANTE || '';
        const totalVentas = parseFloat(row.TotalVentas || row.totalVentas || row.TOTALVENTAS || 0);
        const rendimiento = row.Rendimiento || row.rendimiento || row.RENDIMIENTO || '';
        
        return {
            representante: representante.toString(),
            totalVentas: isNaN(totalVentas) ? 0 : totalVentas,
            rendimiento: rendimiento.toString()
        };
    }).filter(row => row.representante && row.representante.trim() !== '');

    if (originalData.length === 0) {
        alert('No se encontraron datos válidos en el archivo.');
        return;
    }

    // Ordenar por ventas de mayor a menor
    originalData.sort((a, b) => b.totalVentas - a.totalVentas);
    filteredData = [...originalData];

    updateStats();
    updateDescriptions();
    createCharts();
    updateTable();
    setupTableSorting();
}

// Actualizar estadísticas
function updateStats() {
    const totalReps = originalData.length;
    const totalVentas = originalData.reduce((sum, row) => sum + row.totalVentas, 0);
    const ventasPromedio = totalVentas / totalReps;
    const mejorVendedor = originalData[0]?.representante || '-';

    document.getElementById('totalRepresentantes').textContent = totalReps;
    document.getElementById('ventasPromedio').textContent = ventasPromedio.toLocaleString('es-ES', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    document.getElementById('mejorVendedor').textContent = mejorVendedor;
    document.getElementById('totalVentas').textContent = totalVentas.toLocaleString('es-ES');
}

// Actualizar descripciones dinámicamente
function updateDescriptions() {
    const mejorVendedor = originalData[0]?.representante || '';
    const ventasMayor = originalData[0]?.totalVentas || 0;
    
    // Contar representantes por rendimiento
    const rendimientoCounts = {};
    originalData.forEach(row => {
        rendimientoCounts[row.rendimiento] = (rendimientoCounts[row.rendimiento] || 0) + 1;
    });
    
    const categoriaMasFrecuente = Object.keys(rendimientoCounts).reduce((a, b) => 
        rendimientoCounts[a] > rendimientoCounts[b] ? a : b
    );
    const cantidadAlto = rendimientoCounts['Alto'] || 0;

    // Actualizar descripción del gráfico de barras
    const descripcionBarras = document.getElementById('descripcionGraficoBarras');
    descripcionBarras.innerHTML = `
        El gráfico de barras muestra la comparación directa de ventas entre todos los representantes. 
        El mejor representante es <strong>${mejorVendedor}</strong>, con un total de <strong>${ventasMayor.toLocaleString('es-ES')}</strong>, 
        superando significativamente al resto. Los valores decrecen conforme bajamos en el gráfico, 
        lo que ayuda a visualizar las diferencias de desempeño.
    `;

    // Actualizar descripción del gráfico de rendimiento
    const descripcionRendimiento = document.getElementById('descripcionGraficoRendimiento');
    descripcionRendimiento.innerHTML = `
        En este gráfico se observa la distribución de los representantes según su rendimiento. 
        La mayoría se encuentra en la categoría <strong>${categoriaMasFrecuente}</strong>, 
        mientras que solo <strong>${cantidadAlto}</strong> alcanzaron un rendimiento Alto. 
        Esto permite evaluar rápidamente el nivel de desempeño general del equipo.
    `;
}

// Crear gráficos
function createCharts() {
    createVentasChart();
    createRendimientoChart();
}

function createVentasChart() {
    const ctx = document.getElementById('ventasChart').getContext('2d');
    
    // Limitar a los primeros 20 representantes para mejor visualización
    const topData = originalData.slice(0, 20);
    
    if (ventasChart) {
        ventasChart.destroy();
    }

    ventasChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topData.map(row => row.representante),
            datasets: [{
                label: 'Total Ventas',
                data: topData.map(row => row.totalVentas),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `Ventas: ${context.parsed.y.toLocaleString('es-ES')}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value.toLocaleString('es-ES');
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

function createRendimientoChart() {
    const ctx = document.getElementById('rendimientoChart').getContext('2d');
    
    // Contar representantes por rendimiento
    const rendimientoCounts = {};
    originalData.forEach(row => {
        rendimientoCounts[row.rendimiento] = (rendimientoCounts[row.rendimiento] || 0) + 1;
    });

    const labels = Object.keys(rendimientoCounts);
    const data = Object.values(rendimientoCounts);
    const colors = ['#28a745', '#fd7e14', '#dc3545'];

    if (rendimientoChart) {
        rendimientoChart.destroy();
    }

    rendimientoChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 3,
                borderColor: '#fff',
                hoverBorderWidth: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 14
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed} representantes (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Actualizar tabla
function updateTable() {
    tableBody.innerHTML = '';
    
    filteredData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.representante}</td>
            <td>${row.totalVentas.toLocaleString('es-ES')}</td>
            <td class="rendimiento-${row.rendimiento.toLowerCase()}">${row.rendimiento}</td>
        `;
        tableBody.appendChild(tr);
    });
}

// Configurar ordenamiento de tabla
function setupTableSorting() {
    const headers = document.querySelectorAll('.sortable');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const column = header.dataset.sort;
            const direction = currentSort.column === column && currentSort.direction === 'asc' ? 'desc' : 'asc';
            
            currentSort = { column, direction };
            sortData(column, direction);
            updateSortIcons();
        });
    });
}

function sortData(column, direction) {
    filteredData.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        if (column === 'totalVentas') {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
        } else {
            aVal = aVal.toString().toLowerCase();
            bVal = bVal.toString().toLowerCase();
        }
        
        if (direction === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    updateTable();
}

function updateSortIcons() {
    const headers = document.querySelectorAll('.sortable');
    headers.forEach(header => {
        const icon = header.querySelector('.sort-icon');
        const column = header.dataset.sort;
        
        if (currentSort.column === column) {
            icon.textContent = currentSort.direction === 'asc' ? '↑' : '↓';
        } else {
            icon.textContent = '↕';
        }
    });
}

// Filtrado de datos
function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const rendimientoFilterValue = rendimientoFilter.value;
    
    filteredData = originalData.filter(row => {
        const matchesSearch = row.representante.toLowerCase().includes(searchTerm);
        const matchesRendimiento = !rendimientoFilterValue || row.rendimiento === rendimientoFilterValue;
        
        return matchesSearch && matchesRendimiento;
    });
    
    updateTable();
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicación de análisis de ventas cargada');
    console.log('Los datos se cargan automáticamente al abrir la página');
});
