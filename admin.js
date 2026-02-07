const tableBody = document.querySelector("#teamTable tbody");
const exportBtn = document.getElementById("exportBtn");


// Load teams
function loadTeams(){

  const teams = JSON.parse(localStorage.getItem("teams")) || [];

  tableBody.innerHTML = "";

  teams.forEach((team, index) => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${team.teamName}</td>
      <td>${team.leader}</td>
      <td>${team.members}</td>
      <td>${team.startTime}</td>
      <td>${team.status}</td>
    `;

    tableBody.appendChild(row);

  });

}


// Export to Excel (CSV)
exportBtn.addEventListener("click", () => {

  const teams = JSON.parse(localStorage.getItem("teams")) || [];

  if(teams.length === 0){
    alert("No data to export");
    return;
  }

  let csv = "Team Name,Leader,Members,Start Time,Status\n";

  teams.forEach(team => {

    csv += `"${team.teamName}","${team.leader}","${team.members}","${team.startTime}","${team.status}"\n`;

  });

  const blob = new Blob([csv], { type:"text/csv" });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "escape_room_teams.csv";

  a.click();

  URL.revokeObjectURL(url);

});


// Load on start
loadTeams();
