const tickets = [
  { id: 1008, title: "Error al procesar pago empresarial", customer: "Blue Atlas Co.", queue: "billing", priority: "critical", response: 7, sla: 88 },
  { id: 1007, title: "Usuario no recibe invitación del equipo", customer: "Northwind Labs", queue: "access", priority: "high", response: 13, sla: 91 },
  { id: 1006, title: "Reporte exporta columnas incompletas", customer: "Nova Studio", queue: "product", priority: "normal", response: 22, sla: 96 },
  { id: 1005, title: "Ajuste de factura anual", customer: "Casa Marea", queue: "billing", priority: "high", response: 16, sla: 93 },
  { id: 1004, title: "Integración webhook con retraso", customer: "Luma Systems", queue: "product", priority: "critical", response: 9, sla: 89 }
];

const agents = [
  { name: "Ana", load: 72 },
  { name: "Marco", load: 58 },
  { name: "Sofía", load: 83 },
  { name: "Diego", load: 41 }
];

const risks = [
  { queue: "Billing", value: 78 },
  { queue: "Access", value: 52 },
  { queue: "Product", value: 64 },
  { queue: "Enterprise", value: 86 }
];

let currentFilter = "all";

const ticketList = document.querySelector("#ticketList");

function priorityClass(priority) {
  return priority === "critical" ? "critical" : priority === "high" ? "high" : "normal";
}

function renderTickets() {
  const visible = tickets.filter((ticket) => currentFilter === "all" || ticket.priority === currentFilter || ticket.queue === currentFilter);

  ticketList.innerHTML = visible.map((ticket) => `
    <article class="ticket">
      <div>
        <strong>#${ticket.id} · ${ticket.title}</strong>
        <p>${ticket.customer} · Cola ${ticket.queue} · respuesta inicial en ${ticket.response} min</p>
        <div class="ticket-meta">
          <span class="tag ${priorityClass(ticket.priority)}">${ticket.priority}</span>
          <span class="tag">SLA ${ticket.sla}%</span>
          <span class="tag">${ticket.queue}</span>
        </div>
      </div>
      <div class="ticket-actions">
        <button data-id="${ticket.id}">Asignar</button>
      </div>
    </article>
  `).join("");
}

function renderMetrics() {
  document.querySelector("#openTickets").textContent = tickets.length;
  document.querySelector("#criticalTickets").textContent = tickets.filter((ticket) => ticket.priority === "critical").length;
  document.querySelector("#avgResponse").textContent = `${Math.round(tickets.reduce((sum, ticket) => sum + ticket.response, 0) / tickets.length)}m`;
  document.querySelector("#resolvedToday").textContent = 18;
}

function renderAgents() {
  document.querySelector("#agentsList").innerHTML = agents.map((agent) => `
    <div class="agent">
      <div class="agent-row"><span>${agent.name}</span><strong>${agent.load}%</strong></div>
      <div class="bar"><span style="width:${agent.load}%"></span></div>
    </div>
  `).join("");
}

function renderRisks() {
  document.querySelector("#riskChart").innerHTML = risks.map((risk) => `
    <div class="risk">
      <span>${risk.queue}</span>
      <div class="bar"><span style="width:${risk.value}%"></span></div>
      <strong>${risk.value}</strong>
    </div>
  `).join("");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTickets();
  });
});

document.querySelector("#addTicketBtn").addEventListener("click", () => {
  const next = {
    id: 1000 + tickets.length + 1,
    title: "Nuevo caso de soporte prioritario",
    customer: "Cliente demo",
    queue: "product",
    priority: "normal",
    response: 4 + tickets.length,
    sla: 95
  };
  tickets.unshift(next);
  renderMetrics();
  renderTickets();
});

renderMetrics();
renderTickets();
renderAgents();
renderRisks();
