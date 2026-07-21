const tableBody = document.getElementById("tableBody");
const addBtn = document.getElementById("addTeam");
const resetBtn = document.getElementById("reset");
const downloadBtn = document.getElementById("download");

// Create Team Row
function createRow(team = "") {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td class="rank"></td>

        <td>
        <input type="text" class="teamName" placeholder="Team Name" value="${team}">
        </td>

        <td><input type="number" value="0" min="0"></td>

        <td><input type="number" value="0" min="0"></td>

        <td><input class="pos" type="number" value="0" min="0"></td>

        <td><input class="kill" type="number" value="0" min="0"></td>

        <td class="total">0</td>

        <td><button class="deleteBtn">🗑</button></td>

    `;

    tableBody.appendChild(row);

    const inputs = row.querySelectorAll("input");

    // Update TOTAL while typing
    inputs.forEach(input => {

        input.addEventListener("input", () => {

            const pos = Number(row.querySelector(".pos").value) || 0;
            const kill = Number(row.querySelector(".kill").value) || 0;

            row.querySelector(".total").textContent = pos + kill;

        });

        // Sort only after user finishes editing
        input.addEventListener("change", () => {

            updateRanking();

        });

    });

    row.querySelector(".deleteBtn").onclick = () => {

        row.remove();

        updateRanking();

    };

    updateRanking();
}

// Add Team
addBtn.onclick = () => {

    createRow();

};

// Reset
resetBtn.onclick = () => {

    if(confirm("Reset all teams?")){

        tableBody.innerHTML = "";

        createRow();

    }

};

// Ranking Function
function updateRanking() {

    const rows = [...tableBody.querySelectorAll("tr")];

    // Calculate totals
    rows.forEach(row => {

        const pos = Number(row.querySelector(".pos").value) || 0;
        const kill = Number(row.querySelector(".kill").value) || 0;

        row.querySelector(".total").textContent = pos + kill;

    });

    // Sort
    rows.sort((a,b)=>{

        const totalA = Number(a.querySelector(".total").textContent);
        const totalB = Number(b.querySelector(".total").textContent);

        if(totalA === totalB){

            const killA = Number(a.querySelector(".kill").value);
            const killB = Number(b.querySelector(".kill").value);

            return killB - killA;

        }

        return totalB - totalA;

    });

    // Re-append
    rows.forEach(row => tableBody.appendChild(row));

    // Update Rank
    rows.forEach((row,index)=>{

        row.querySelector(".rank").textContent = index + 1;

    });

}

// Download PNG
downloadBtn.onclick = () => {

    const captureArea = document.getElementById("captureArea");
    const buttons = document.querySelector(".buttons");

    buttons.style.display = "none";

    // Hide Action column
    const actionCells = captureArea.querySelectorAll("th:last-child, td:last-child");
    actionCells.forEach(cell => cell.style.display = "none");

    // Replace inputs with spans
    const inputs = captureArea.querySelectorAll("input");
    const replacements = [];

    inputs.forEach(input => {

        const span = document.createElement("span");
        span.className = "export-value";
        span.textContent = input.value;

        replacements.push({
            input,
            span
        });

        input.style.display = "none";
        input.parentNode.appendChild(span);

    });

    html2canvas(captureArea,{
        scale:3,
        useCORS:true,
        backgroundColor:"#05060a"
    }).then(canvas=>{

        const link = document.createElement("a");

        link.download = "YNB-Esports-Daily-Scrim.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

        // Restore inputs
        replacements.forEach(item=>{

            item.span.remove();

            item.input.style.display = "";

        });

        actionCells.forEach(cell => cell.style.display = "");

        buttons.style.display = "flex";

    });

};

// First Team
createRow("TEAM 1");