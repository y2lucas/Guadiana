function nav(id, element) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    if (element) {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active-icon'));
        element.classList.add('active-icon');
    }

    carregarRelatos();
}

function salvarRelato() {
    const tipo = document.getElementById('tipo').value;
    const risco = document.getElementById('risco').value;

    const novoRelato = {
        id: "ID_" + Math.floor(Math.random() * 10000),
        incidente: tipo,
        nivel_risco: risco,
        data_hora: new Date().toLocaleString(),
        localizacao: { lat: -23.55, lng: -46.63 }
    };

    let banco = JSON.parse(localStorage.getItem('guardia_db')) || [];

    banco.push(novoRelato);

    localStorage.setItem('guardia_db', JSON.stringify(banco));

    alert("Relato gerado com sucesso! Dados salvos em JSON no navegador.");
    carregarRelatos();
}

function carregarRelatos() {
    const banco = JSON.parse(localStorage.getItem('guardia_db')) || [];
    const container = document.getElementById('listaRelatos');

    if (container) {
        if (banco.length === 0) {
            container.innerHTML = "Nenhum relato enviado ainda.";
        } else {
            container.innerHTML = banco.reverse().map(item => `
                <div class="border-bottom mb-2 pb-1">
                    <strong class="text-dark">${item.incidente}</strong> (Risco: ${item.nivel_risco})<br>
                    <span style="font-size: 10px;">${item.data_hora}</span>
                </div>
            `).join('');
        }
    }
}

carregarRelatos();