function team(name, abreviation, logo, wins, losses, overtimeloss, goalsfor, goalsAgainst, games, roster, colors){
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
    this.colors = colors

    this.getPoints = function(){
        return((this.wins * 2) + this.overtimeLosses);
    }

    this.goalDiff = function(){
        return(this.goalsFor - this.goalsAgainst)
    }
    
    this.GetRecord = function() {
        return this.wins + "-" + this.losses + "-" + this.overtimeLosses;
    }

    this.getWinPercentage = function() {

        if (this.getGamesPlayed() === 0) {
            return 0;
        }

        return (this.wins / this.getGamesPlayed()) * 100;
    }

    this.getplayer = function(index) {
        return this.roster[index];
    }
}

var Bruins = new team("Boston Bruins", 
    "BOS", 
    "images/Logo_Bruins_Boston.png", 
    17, 11, 1, 102, 87, 29,
    [
        // Offensive lines (LW, C, RW)
        "Casey Mittlestadt", "Pavel Zacha", "David Pastrnak",
        "JJ Paterka", "Fraser Minten", "Morgan Geekie",
        "Marat Khusnutdinov", "Matthew Poitras", "James Hagens",
        "Tanner Jeannot", "Sean Kuraly", "Mark Kastelic",
        
        // Defensive pairings (LD, RD)
        "Hampus Lindholm","Charlie McAvoy",
        "Nikita Zadorov","Connor Clifton",
        "Mason Lohrei","Will Borgen",
        
        // Goalies
        "Jeremy Swayman","Michael DiPietro"
    ],
        
    ["#000000","#FFFFFF","#FFB81C"]);

var Sabres = new team("Buffalo Sabres",
    "BUF",
    "images/Logo_Sabres_Buffalo.png",
    16, 10, 3, 95, 89, 29,
    [
        // Offensive lines (LW, C, RW)
        "Zach Benson", "Jiri Kulich", "Tage Thompson",
        "Jason Zucker", "Ryan McLeod", "Jack Quinn",
        "Peyton Krebs", "Konsta Helenius", "Josh Doan",
        "Beck Malenstyn", "Justin Danforth", "Sam Carrick",

        // Defensive pairings (LD, RD)
        "Olen Zellweger", "Rasmus Dahlin",
        "Owen Power", "Conor Timmins",
        "Caleb Jones", "Louis Crevier",

        // Goalies
        "Ukko-Pekka Luukkonen", "Alex Lyon"
    ],
    ["#003087", "#FFFFFF", "#FFB81C"]);
