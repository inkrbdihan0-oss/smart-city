const slots = [
    { id: 1, code: "A-01", zone: "Dostyk Plaza", status: "free" },
    { id: 2, code: "A-02", zone: "Dostyk Plaza", status: "occ" },
    { id: 3, code: "B-01", zone: "Esentai Tower", status: "free" },
    { id: 4, code: "B-02", zone: "Esentai Tower", status: "free" }
];

function renderParking() {
    const grid = document.getElementById("parking-grid");
    if (!grid) return;
    grid.innerHTML = slots.map(s => `
        <div class="slot ${s.status}">
            <b>${s.code}</b><br><small>${s.zone}</small><br>
            <span style="color:${s.status==='free'?'var(--accent)':'#ef4444'}">${s.status==='free'?'БОС':'БРОНЬ'}</span>
        </div>
    `).join("");
}
document.addEventListener("DOMContentLoaded", renderParking);