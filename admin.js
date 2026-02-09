const tableBody = document.querySelector("#teamTable tbody");
const exportBtn = document.getElementById("exportBtn");


/* =========================
   LOAD & RANK TEAMS
========================= */

function loadTeams(){

  let teams = JSON.parse(localStorage.getItem("teams")) || [];

  // Rank by: Completed first, then least retries, then fastest time
  teams.sort((a,b)=>{

    // Completed first
    if(a.status === "Completed" && b.status !== "Completed") return -1;
    if(a.status !== "Completed" && b.status === "Completed") return 1;

    // Fewer retries better
    if(a.retryCount !== b.retryCount){
      return a.retryCount - b.retryCount;
    }

    // Faster time better
    if(a.endTime && b.endTime){

      let t1 = new Date(a.endTime) - new Date(a.startTime);
      let t2 = new Date(b.endTime) - new Date(b.startTime);

      return t1 - t2;
    }

    return 0;
  });


  tableBody.innerHTML = "";


  teams.forEach((team, i) => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${team.teamName || "-"}</td>
      <td>${team.leader || "-"}</td>
      <td>${team.members || "-"}</td>
      <td>${team.startTime || "-"}</td>
      <td>${team.endTime || "-"}</td>
      <td>${team.status || "-"}</td>
      <td>${team.retryCount || 0}</td>
    `;

    tableBody.appendChild(tr);

  });


}


/* =========================
   EXPORT TO EXCEL
========================= */

exportBtn.addEventListener("click", ()=>{

  let teams = JSON.parse(localStorage.getItem("teams")) || [];

  if(teams.length === 0){
    alert("No data to export");
    return;
  }

  let csv =
    "Rank,Team,Leader,Members,Start Time,End Time,Status,Retries\n";


  teams.forEach((team,index)=>{

    csv +=
      `${index+1},${team.teamName},${team.leader},${team.members},`+
      `${team.startTime},${team.endTime || "-"},`+
      `${team.status},${team.retryCount || 0}\n`;
  });


  const blob = new Blob([csv],{type:"text/csv"});
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "escape_room_results.csv";

  a.click();

  URL.revokeObjectURL(url);

});


/* Load on Start */
loadTeams();
