const mesesLabels = [
    "Enero","Febrero","Marzo","Abril","Mayo","Junio",
    "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
];

const mesesIDs = [
    "enero","febrero","marzo","abril","mayo","junio",
    "julio","agosto","septiembre","octubre","noviembre","diciembre"
];

let chartInstance = null;

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    const tipo = document.getElementById("tipo").value;

    const valores = mesesIDs.map(id => {
        const input = document.getElementById(id).value.trim();
        return input === "" ? 0 : Number(input);
    });

    if (chartInstance) chartInstance.destroy();

    const ctx = document.getElementById("grafico").getContext("2d");

    chartInstance = new Chart(ctx, {
        type: tipo,
        data: {
            labels: mesesLabels,
            datasets: [{
                label: "Ventas por mes",
                data: valores,
                borderWidth: 2,
                backgroundColor: "rgba(235, 54, 54, 0.5)",
                borderColor: "rgba(235, 54, 54, 1)"
            }]
        },
        options: {
            responsive: true
        }
    });
});
