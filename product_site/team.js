function team(name, abbreviation, logo, wins, losses, overtimeLosses, goalsFor, goalsAgainst, games, roster, colors, video) {
    this.name = name;
    this.logo = logo;
    this.abbreviation = abbreviation;
    this.losses = losses;
    this.wins = wins;
    this.goalsFor = goalsFor;
    this.overtimeLosses = overtimeLosses;
    this.games = games;
    this.goalsAgainst = goalsAgainst;
    this.roster = roster;
    this.colors = colors;
    this.video = video;

    this.getPoints = function() {
        return (this.wins * 2) + this.overtimeLosses;
    };

    this.goalDiff = function() {
        return this.goalsFor - this.goalsAgainst;
    };

    this.getRecord = function() {
        return this.wins + "-" + this.losses + "-" + this.overtimeLosses;
    };

    this.getWinPercentage = function() {
        if (this.games === 0) {
            return 0;
        }

        return (this.wins / this.games) * 100;
    };

    this.getPlayer = function(index) {
        return this.roster[index];
    };
}

var Bruins = new team(
    "Boston Bruins",
    "BOS",
    "images/Logo_Bruins_Boston.png",
    17, 11, 1, 102, 87, 29,
    [
        "Casey Mittlestadt", "Pavel Zacha", "David Pastrnak",
        "JJ Paterka", "Fraser Minten", "Morgan Geekie",
        "Marat Khusnutdinov", "Matthew Poitras", "James Hagens",
        "Tanner Jeannot", "Sean Kuraly", "Mark Kastelic",
        "Hampus Lindholm", "Charlie McAvoy",
        "Nikita Zadorov", "Connor Clifton",
        "Mason Lohrei", "Will Borgen",
        "Jeremy Swayman", "Michael DiPietro"
    ],
    ["#000000", "#FFFFFF", "#FFB81C"],
    "https://www.youtube.com/embed/AcQTiruicFo?si=ErOpVRqnBi4KlZLK"
);

var Sabres = new team(
    "Buffalo Sabres",
    "BUF",
    "images/Logo_Sabres_Buffalo.png",
    16, 10, 3, 95, 89, 29,
    [
        "Zach Benson", "Jiri Kulich", "Tage Thompson",
        "Jason Zucker", "Ryan McLeod", "Jack Quinn",
        "Peyton Krebs", "Konsta Helenius", "Josh Doan",
        "Beck Malenstyn", "Justin Danforth", "Sam Carrick",
        "Olen Zellweger", "Rasmus Dahlin",
        "Owen Power", "Conor Timmins",
        "Caleb Jones", "Louis Crevier",
        "Ukko-Pekka Luukkonen", "Alex Lyon"
    ],
    ["#003087", "#FFFFFF", "#FFB81C"],
    "https://www.youtube.com/embed/FL9r5cr-gec?si=M42vbFb9T_SokR2_"
);

var teams = [Bruins, Sabres];
var teamId = sessionStorage.getItem("selectedTeam");
var selectedTeam = Bruins;

for (var i = 0; i < teams.length; i++) {
    if (teams[i].abbreviation === teamId) {
        selectedTeam = teams[i];
        break;
    }
}

function changeColors() {
    var awayMode = document.body.classList.contains("away-mode");
    var backgroundColor;
    var textColor;
    var bodyBackgroundColor;

    if (awayMode) {
        backgroundColor = selectedTeam.colors[1];
        textColor = selectedTeam.colors[0];
        bodyBackgroundColor = "#eeeeee";
    } else {
        backgroundColor = selectedTeam.colors[0];
        textColor = selectedTeam.colors[1];
        bodyBackgroundColor = selectedTeam.colors[0];
    }

    var cards = document.getElementsByClassName("card");
    var content = document.getElementsByClassName("content");

    document.body.style.backgroundColor = bodyBackgroundColor;
    document.body.style.color = textColor;

    for (var i = 0; i < cards.length; i++) {
        cards[i].style.backgroundColor = backgroundColor;
        cards[i].style.color = textColor;
        cards[i].style.borderColor = selectedTeam.colors[2];
    }

    for (var i = 0; i < content.length; i++) {
        content[i].style.backgroundColor = backgroundColor;
        content[i].style.color = textColor;
        content[i].style.borderColor = selectedTeam.colors[2];
    }

    var header = document.querySelector(".team-header");
    header.style.backgroundColor = backgroundColor;
    header.style.color = textColor;
    header.style.borderBottomColor = selectedTeam.colors[2];
}

function toggleJersey() {
    document.body.classList.toggle("away-mode");
    changeColors();
}

function loadTeam() {
    document.getElementById("teamName").textContent = selectedTeam.name;
    document.getElementById("teamRecord").textContent = selectedTeam.getRecord();
    document.getElementById("points").textContent = selectedTeam.getPoints();
    document.getElementById("gamesPlayed").textContent = selectedTeam.games;
    document.getElementById("wins").textContent = selectedTeam.wins;
    document.getElementById("losses").textContent = selectedTeam.losses;
    document.getElementById("overtimeLosses").textContent = selectedTeam.overtimeLosses;
    document.getElementById("goalsFor").textContent = selectedTeam.goalsFor;
    document.getElementById("goalsAgainst").textContent = selectedTeam.goalsAgainst;
    document.getElementById("goalDiff").textContent = selectedTeam.goalDiff();
    document.getElementById("winPercentage").textContent =
        selectedTeam.getWinPercentage().toFixed(1) + "%";

    var logo = document.getElementById("teamLogo");
    logo.src = selectedTeam.logo;
    logo.alt = selectedTeam.name + " logo";

    for (var i = 0; i < selectedTeam.roster.length; i++) {
        var playerCell = document.getElementById("player" + i);
        if (playerCell) {
            playerCell.textContent = selectedTeam.getPlayer(i);
        }
    }

    var teamVideo = document.getElementsByTagName("iframe")[0];
    if (selectedTeam.video) {
        teamVideo.src = selectedTeam.video;
        teamVideo.title = selectedTeam.name + " video";
        teamVideo.hidden = false;
    } else {
        teamVideo.removeAttribute("src");
        teamVideo.hidden = true;
    }

    changeColors();
}

document.getElementById("jerseyToggle").addEventListener("click", toggleJersey);
loadTeam();
