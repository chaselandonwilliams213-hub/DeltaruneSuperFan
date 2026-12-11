console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var humanFormShowing = true;
var monsterFormShowing = false;

// declare your functions
function cage() {
  if (humanFormShowing == true) {
    console.log("HUMAN STUFF");
    //document.getElementById("human").src = "images/faces/Kris.png";
    document.getElementById("character-text").textContent =
      "Kris Dreemurr is the main protagonist of Deltarune. They are the quiet first hero of the prophecy, and display more independence in later Chapters. Kris lives together with their mother, Toriel, at the Dreemurr residence in northern Hometown.";
    document.getElementById("soul").play();
  }
  if (monsterFormShowing == true) {
    console.log("MONSTER STUFF");
    document.getElementById("character-text").textContent =
      "Kris' title and stats: LV1, Leader, Commands the party with various ACTs.";
    document.getElementById("kris").play();
  }
}

function girl() {
  if (humanFormShowing == true) {
    console.log("HUMAN STUFF");
    document.getElementById("character-text").textContent =
      "Susie is one of the main characters of Deltarune. She is the rude and rebellious second hero of the prophecy, who warms up to others in later Chapters. Susie does not have a known home in the Light World, though she acts dismissive towards the east apartments.";
    document.getElementById("susie").play();
  }
  if (monsterFormShowing == true) {
    console.log("MONSTER STUFF");
    document.getElementById("character-text").textContent =
      "Susie's title and stats: LV 1, Dark Knight, Does Damage using Dark Energy ";
    document.getElementById("shock").play();
  }
}

function holiday() {
  if (humanFormShowing == true) {
    console.log("HUMAN STUFF");
    //document.getElementById("human").src = "images/faces/Kris.png";
    document.getElementById("character-text").textContent =
      "Noelle Holiday is one of the main characters of Deltarune. She is one of Kris and Susie's classmates, as well as the former's neighbor and childhood friend. Northwest in Hometown, Noelle lives in a mansion with her parents.";
    document.getElementById("noelle").play();
  }
  if (monsterFormShowing == true) {
    console.log("MONSTER STUFF");
    document.getElementById("character-text").textContent =
      "Noelle's Title and Stats: LV 1, Snowcaster, Might be able to use some cool moves.";
    document.getElementById("ice").play();
  }
}

//https://www.w3schools.com/jsref/met_audio_play.asp
function playSong() {}

function fountain() {
  console.log(monsterFormShowing);
  if (monsterFormShowing == false) {
    document.getElementById("human").src = "images/faces/darkkris.png";
    document.getElementById("monster").src = "images/faces/darksusie.png";
    document.getElementById("elly").src = "images/faces/darknoelle.png";
    humanFormShowing = false;
    monsterFormShowing = true;
    document.getElementById("my-song").play();
  } else {
    document.getElementById("human").src = "images/faces/light.png";
    document.getElementById("monster").src = "images/faces/Susie.png";
    document.getElementById("elly").src = "images/faces/Noelle.png";
    humanFormShowing = true;
    monsterFormShowing = false;
    document.getElementById("real").play();
    //document.getElementById("my-song").pause();
  }
}
