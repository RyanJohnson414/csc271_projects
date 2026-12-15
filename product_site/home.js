
function selectTeam(team) {

    sessionStorage.setItem("selectedTeam", team.abbreviation);

    window.location.href = "hockeyteam.html";
}

document.getElementById("Boston").addEventListener("click", function() {
    selectTeam({abbreviation: "BOS"});
});

document.getElementById("Buffalo").addEventListener("click", function() {
    selectTeam({abbreviation: "BUF"});
});