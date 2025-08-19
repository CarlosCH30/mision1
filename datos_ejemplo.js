// Datos de ejemplo para probar la aplicación
// Puedes usar estos datos si no tienes el archivo Excel

const datosEjemplo = [
    { representante: "María González", totalVentas: 185000, rendimiento: "Alto" },
    { representante: "Carlos Rodríguez", totalVentas: 172000, rendimiento: "Alto" },
    { representante: "Ana Martínez", totalVentas: 165000, rendimiento: "Alto" },
    { representante: "Luis Pérez", totalVentas: 158000, rendimiento: "Alto" },
    { representante: "Sofia López", totalVentas: 152000, rendimiento: "Alto" },
    { representante: "Diego Silva", totalVentas: 145000, rendimiento: "Medio" },
    { representante: "Carmen Ruiz", totalVentas: 138000, rendimiento: "Medio" },
    { representante: "Javier Torres", totalVentas: 132000, rendimiento: "Medio" },
    { representante: "Isabella Morales", totalVentas: 128000, rendimiento: "Medio" },
    { representante: "Roberto Herrera", totalVentas: 122000, rendimiento: "Medio" },
    { representante: "Patricia Vargas", totalVentas: 118000, rendimiento: "Medio" },
    { representante: "Fernando Castro", totalVentas: 112000, rendimiento: "Medio" },
    { representante: "Valentina Rojas", totalVentas: 108000, rendimiento: "Medio" },
    { representante: "Miguel Jiménez", totalVentas: 102000, rendimiento: "Medio" },
    { representante: "Daniela Moreno", totalVentas: 98000, rendimiento: "Medio" },
    { representante: "Alejandro Vega", totalVentas: 92000, rendimiento: "Bajo" },
    { representante: "Camila Paredes", totalVentas: 88000, rendimiento: "Bajo" },
    { representante: "Ricardo Soto", totalVentas: 85000, rendimiento: "Bajo" },
    { representante: "Natalia Flores", totalVentas: 82000, rendimiento: "Bajo" },
    { representante: "Gabriel Espinoza", totalVentas: 78000, rendimiento: "Bajo" },
    { representante: "Lucía Valenzuela", totalVentas: 75000, rendimiento: "Bajo" },
    { representante: "Andrés Mendoza", totalVentas: 72000, rendimiento: "Bajo" },
    { representante: "Paula Guzmán", totalVentas: 68000, rendimiento: "Bajo" },
    { representante: "Felipe Salazar", totalVentas: 65000, rendimiento: "Bajo" },
    { representante: "Mariana Contreras", totalVentas: 62000, rendimiento: "Bajo" },
    { representante: "Sebastián Miranda", totalVentas: 59000, rendimiento: "Bajo" },
    { representante: "Valeria Fuentes", totalVentas: 56000, rendimiento: "Bajo" },
    { representante: "Matías Reyes", totalVentas: 53000, rendimiento: "Bajo" },
    { representante: "Antonella Campos", totalVentas: 50000, rendimiento: "Bajo" },
    { representante: "Nicolás Figueroa", totalVentas: 47000, rendimiento: "Bajo" },
    { representante: "Constanza Acosta", totalVentas: 44000, rendimiento: "Bajo" },
    { representante: "Maximiliano Cortés", totalVentas: 41000, rendimiento: "Bajo" },
    { representante: "Javiera Sepúlveda", totalVentas: 38000, rendimiento: "Bajo" },
    { representante: "Benjamín Bravo", totalVentas: 35000, rendimiento: "Bajo" },
    { representante: "Catalina Muñoz", totalVentas: 32000, rendimiento: "Bajo" },
    { representante: "Tomás Vera", totalVentas: 29000, rendimiento: "Bajo" },
    { representante: "Emilia Sandoval", totalVentas: 26000, rendimiento: "Bajo" },
    { representante: "Agustín Bustos", totalVentas: 23000, rendimiento: "Bajo" },
    { representante: "Florencia Tapia", totalVentas: 20000, rendimiento: "Bajo" },
    { representante: "Joaquín Leiva", totalVentas: 17000, rendimiento: "Bajo" },
    { representante: "Antonia Riquelme", totalVentas: 14000, rendimiento: "Bajo" },
    { representante: "Cristóbal Palma", totalVentas: 11000, rendimiento: "Bajo" },
    { representante: "Martina Sanhueza", totalVentas: 8000, rendimiento: "Bajo" },
    { representante: "Felipe Cáceres", totalVentas: 5000, rendimiento: "Bajo" },
    { representante: "Amanda Peña", totalVentas: 2000, rendimiento: "Bajo" },
    // Agregando más representantes para llegar a 72
    { representante: "Roberto Sánchez", totalVentas: 195000, rendimiento: "Alto" },
    { representante: "Laura Torres", totalVentas: 188000, rendimiento: "Alto" },
    { representante: "Pedro Ramírez", totalVentas: 182000, rendimiento: "Alto" },
    { representante: "Elena Castro", totalVentas: 175000, rendimiento: "Alto" },
    { representante: "Manuel Ortiz", totalVentas: 168000, rendimiento: "Alto" },
    { representante: "Isabel Morales", totalVentas: 162000, rendimiento: "Alto" },
    { representante: "Francisco Ruiz", totalVentas: 155000, rendimiento: "Alto" },
    { representante: "Carmen Silva", totalVentas: 148000, rendimiento: "Medio" },
    { representante: "José Mendoza", totalVentas: 142000, rendimiento: "Medio" },
    { representante: "Rosa Herrera", totalVentas: 135000, rendimiento: "Medio" },
    { representante: "Alberto Vargas", totalVentas: 128000, rendimiento: "Medio" },
    { representante: "Teresa Jiménez", totalVentas: 122000, rendimiento: "Medio" },
    { representante: "Ricardo Moreno", totalVentas: 115000, rendimiento: "Medio" },
    { representante: "Sandra Vega", totalVentas: 108000, rendimiento: "Medio" },
    { representante: "Héctor Paredes", totalVentas: 102000, rendimiento: "Medio" },
    { representante: "Mónica Soto", totalVentas: 95000, rendimiento: "Medio" },
    { representante: "Eduardo Flores", totalVentas: 88000, rendimiento: "Bajo" },
    { representante: "Verónica Espinoza", totalVentas: 82000, rendimiento: "Bajo" },
    { representante: "Raúl Valenzuela", totalVentas: 76000, rendimiento: "Bajo" },
    { representante: "Adriana Guzmán", totalVentas: 70000, rendimiento: "Bajo" },
    { representante: "Oscar Salazar", totalVentas: 64000, rendimiento: "Bajo" },
    { representante: "Natalia Contreras", totalVentas: 58000, rendimiento: "Bajo" },
    { representante: "Fernando Miranda", totalVentas: 52000, rendimiento: "Bajo" },
    { representante: "Patricia Fuentes", totalVentas: 46000, rendimiento: "Bajo" },
    { representante: "Mauricio Reyes", totalVentas: 40000, rendimiento: "Bajo" },
    { representante: "Carolina Campos", totalVentas: 34000, rendimiento: "Bajo" },
    { representante: "Gustavo Figueroa", totalVentas: 28000, rendimiento: "Bajo" },
    { representante: "Diana Acosta", totalVentas: 22000, rendimiento: "Bajo" },
    { representante: "Hugo Cortés", totalVentas: 16000, rendimiento: "Bajo" },
    { representante: "Lorena Sepúlveda", totalVentas: 10000, rendimiento: "Bajo" },
    { representante: "Arturo Bravo", totalVentas: 4000, rendimiento: "Bajo" }
];

// Función para cargar datos de ejemplo
function cargarDatosEjemplo() {
    console.log('Cargando datos de ejemplo...');
    processData(datosEjemplo);
}

// Datos de dispositivos más vendidos
const datosDispositivos = [
    { dispositivo: "BLU Advance 5.0", ventas: 95000, ranking: 1 },
    { dispositivo: "BLU Studio X8", ventas: 92000, ranking: 2 },
    { dispositivo: "Samsung Galaxy A20", ventas: 88000, ranking: 3 },
    { dispositivo: "Samsung Galaxy S5", ventas: 85000, ranking: 4 },
    { dispositivo: "Moto G Plus", ventas: 82000, ranking: 5 }
];

// Función para crear gráfico de dispositivos
function crearGraficoDispositivos() {
    const ctx = document.getElementById('dispositivosChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: datosDispositivos.map(d => d.dispositivo),
            datasets: [{
                label: 'Unidades Vendidas',
                data: datosDispositivos.map(d => d.ventas),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(153, 102, 255, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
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
                        title: function(context) {
                            const dataIndex = context[0].dataIndex;
                            const ranking = datosDispositivos[dataIndex].ranking;
                            return `#${ranking} - ${context[0].label}`;
                        },
                        label: function(context) {
                            return `Ventas: ${context.parsed.y.toLocaleString('es-ES')} unidades`;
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
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

// Cargar datos automáticamente al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos automáticamente después de un breve delay
    setTimeout(() => {
        cargarDatosEjemplo();
        crearGraficoDispositivos();
    }, 300);
});

// Estilos para el botón de ejemplo
const style = document.createElement('style');
style.textContent = `
    .ejemplo-button {
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .ejemplo-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    .ejemplo-button:active {
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
