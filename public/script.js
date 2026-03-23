const API = "/leads";

const form = document.getElementById("leadForm");
const leadsDiv = document.getElementById("leads");

const stages = [
  "Contato inicial",
  "Enviou proposta",
  "Aguardando resposta do cliente",
  "Aguardando pagamento"
];

// ==========================
// Criar lead
// ==========================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nome: document.getElementById("nome").value,
    telefone: document.getElementById("telefone").value,
    origem: document.getElementById("origem").value,
    veiculo: document.getElementById("veiculo").value
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  form.reset();
  loadLeads();
});

// ==========================
// Criar pipeline visual
// ==========================
function createPipeline(stageAtual) {
  const container = document.createElement("div");
  container.className = "pipeline";

  const currentIndex = stages.indexOf(stageAtual);

  stages.forEach((stage, index) => {
    const div = document.createElement("div");
    div.className = "stage";

    if (index < currentIndex) div.classList.add("done");
    if (index === currentIndex) div.classList.add("active");

    div.textContent = stage;
    container.appendChild(div);
  });

  return container;
}

// ==========================
// Criar botão de avanço
// ==========================
function createAdvanceButton(lead) {
  const button = document.createElement("button");
  button.textContent = "Avançar negociação";

  button.addEventListener("click", async () => {
    await fetch(`${API}/${lead.id}/advance`, {
      method: "PATCH"
    });

    loadLeads();
  });

  return button;
}

// ==========================
// Renderizar uma lead
// ==========================
function renderLead(lead) {
  const div = document.createElement("div");
  div.className = "lead";

  const info = document.createElement("div");
  info.innerHTML = `
    <strong>${lead.nome}</strong><br>
    📞 ${lead.telefone}<br>
    🚗 ${lead.veiculo}<br>
    📍 ${lead.origem}<br>
    <p>Status: <strong>${lead.status}</strong></p>
  `;

  div.appendChild(info);
  div.appendChild(createPipeline(lead.stage));

  if (!lead.status.includes("Finalizado")) {
    div.appendChild(createAdvanceButton(lead));
  } else {
    const encerrado = document.createElement("p");
    encerrado.innerHTML = "<em>Negociação encerrada</em>";
    div.appendChild(encerrado);
  }

  return div;
}

// ==========================
// Listar leads
// ==========================
async function loadLeads() {
  const res = await fetch(API);
  const leads = await res.json();

  leadsDiv.innerHTML = "";

  leads.forEach(lead => {
    const leadElement = renderLead(lead);
    leadsDiv.appendChild(leadElement);
  });
}

// ==========================
loadLeads();