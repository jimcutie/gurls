var wordBank = [

    "ABIDE","ABOVE","ACTOR","ACUTE","ADORE","ADULT","AGENT","AGILE","ALERT","ALIEN",
    "ALIGN","ALIVE","ALONE","ALONG","ALTER","AMBER","AMONG","AMPLE","ANGEL","ANGLE",
    "ANGRY","ANODE","APRON","ARGUE","ARISE","ARMED","ARSON","ASIDE","ATONE",

    "AUDIO","AUDIT","AVOID","BADGE","BAKER","BALMY","BASIC","BATCH",
    "BEACH","BEARD","BEAST","BEGIN","BEING","BENCH","BIRTH","BLACK","BLAME","BLEND",

    "BLIND","BLOCK","BLOND","BOARD","BOAST","BOUND","BRAIN","BRAKE","BRAND","BRAVE",
    "BREAD","BREAK","BRICK","BRIDE","BRIEF","BRING","BROAD","BROKE","BROWN","BUILD",

    "BUILT","BUYER","CABLE","CANDY","CAUSE","CHAIN","CHAIR","CHAOS",
    "CHARM","CHASE","CHEAP","CHEST","CHIEF","CHILD","CHINA","CHOIR","CLAIM",

    "CLEAN","CLEAR","COAST","COUNT","COURT","COVER","CRAFT",
    "CRANE","CRASH","CRIME","CROWN","CURVE","DAILY","DANCE","DEALT",

    "DEATH","DEBUT","DELAY","DEPTH","DIRTY","DOING","DOUBT","DOZEN","DRAFT",
    "DRAWN","DREAM","DRINK","DRIVE","DROVE","DYING","EARTH","EIGHT",

    "EMPTY","ENJOY","ENTRY","EQUAL","EXACT","EXIST","EXTRA",
    "FAITH","FALSE","FAULT","FIELD","FIGHT","FINAL","FIRST","FIXED","FLASH",

    "FLUID","FOCUS","FORCE","FORTH","FOUND","FRAME","FRANK","FRESH","FRONT",
    "FRUIT","GIANT","GLOBE","GRACE","GRADE","GRANT","GRAVE",

    "GREAT","GROUP","GROWN","GUARD","GUIDE","HEART","HEAVY","HONEY",
    "HORSE","HOTEL","HOUSE","HUMAN","IDEAL","IMAGE","IMPLY","INDEX","INPUT","JOINT",

    "JUDGE","LARGE","LASER","LATER","LAUGH","LAYER","LEARN",
    "LEAST","LIGHT","LOGIC","LOWER","LUCKY",

    "LUNCH","MAGIC","MAJOR","MAKER","MARCH","MATCH","MAYOR","MEANT","MEDIA","METAL",
    "MIGHT","MINOR","MODEL","MONEY","MONTH","MOUNT","MOUSE","MOUTH","MOVED",

    "MOVIE","MUSIC","NEWLY","NIGHT","NOISE","NORTH","NOTED","NOVEL",
    "NURSE","OCEAN","OFTEN","OTHER","OUGHT","PAINT","PANEL",

    "PARTY","PHASE","PHONE","PILOT","PITCH","PLACE","PLAIN",
    "PLANE","PLANT","PLATE","POINT","POUND","POWER","PRICE","PRIDE","PRIME",

    "PRINT","PRIZE","PROUD","PROVE","QUERY","QUEST","QUICK","QUIET",
    "QUITE","RADIO","RAISE","RANGE","RAPID","RATIO","REACH","READY","RIGHT",

    "ROUND","ROUTE","ROYAL","SCALE","SCOPE","SCORE",
    "SHAPE","SHARE","SHARP","SHELF","SHIFT","SHINE","SHIRT","SHOCK",

    "SHORT","SHOWN","SIGHT","SINCE","SLIDE","SMART","SMILE","SMOKE",
    "SOLID","SOLVE","SOUND","SOUTH","SPACE","SPARE","SPEAK","SPEND","SPLIT",

    "SPOKE","SPORT","STAGE","STAKE","STAND","STICK","STOCK",
    "STONE","STORE","STORM","STORY","STRIP","STUCK","STUDY","STYLE","SUGAR","SUITE",

    "SUPER","TABLE","TAKEN","TEACH","THANK","THEIR",
    "THICK","THING","THINK","THIRD","THOSE","THROW","TIMES","TIRED",

    "TODAY","TOPIC","TOUCH","TOUGH","TOWER","TRACK","TRADE","TRAIN",
    "TREND","TRIAL","TRUCK","TRULY","TWICE","UNDER","UNITY",

    "UNTIL","UPSET","URBAN","USAGE","VALID","VALUE","VIDEO",
    "VOICE","WASTE","WATCH","WATER","WHILE","WHITE","WHOLE","WHOSE",

    "WOMAN","WORLD","WORTH","WOULD","WRITE","WRONG","YIELD","YOUNG","YOUTH"

];  

var secretWord = "";
var attempts = 0;
const MAXATTEMPTS = 6;

var today = new Date();
document.getElementById("date").innerText =
"Date: " + today.toDateString();


function selectWord(){
    var index = Math.floor(Math.random() * wordBank.length);
    return wordBank[index];
}

function createRow(rowIndex){
    var game = document.getElementById("game");
    var row = document.createElement("div");
    row.className = "row";

    for(var i=0;i<5;i++){
        var box = document.createElement("input");

        box.type = "text";
        box.maxLength = 1;
        box.className = "box";
        box.id = "box"+rowIndex+"_"+i;

        box.setAttribute(
            "onkeyup",
            "moveNext(" + rowIndex + "," + i + ")"
        );

        box.setAttribute(
            "onkeydown",
            "moveBack(event," + rowIndex + "," + i + ")"
        );
        row.appendChild(box);
    }

game.appendChild(row);
}

function createBoard(){
    for(var i=0;i<MAXATTEMPTS;i++){
        createRow(i);
    }
}

function getGuess(){
    var guess = "";

    for(var i=0;i<5;i++){
        var box = document.getElementById("box"+attempts+"_"+i);
        var value = box.value.toUpperCase();

        if(value === "") {
            alert("Please fill all boxes!");
            return;
        }
        
        else if(value < "A" || value > "Z") {
            alert("Only letters are allowed!");
            return;
    }
        guess += value;
    }

return guess;
}

function lockRow(row){
    for(var i=0;i<5;i++){
        document.getElementById("box"+row+"_"+i).disabled = true;
    }
}

function colorBoxes(guess){
    var secretArray = secretWord.split("");
    var guessArray = guess.split("");

    var result = ["wrong","wrong","wrong","wrong","wrong"];

    for(var i=0;i<5;i++){
        if(guessArray[i] === secretArray[i]){
            result[i] = "correct";
            secretArray[i] = null;
            guessArray[i] = null;
        }
    }

    for(var i=0;i<5;i++){
        if(guessArray[i] != null){
            var index = secretArray.indexOf(guessArray[i]);

            if(index != -1){
                result[i] = "present";
                secretArray[index] = null;
            }
        }
    }

    for(var i=0;i<5;i++){
        var box = document.getElementById("box"+attempts+"_"+i);

        box.className = "box " + result[i];
    }
}

function updateRowAccess(){
    for(var r = 0; r < MAXATTEMPTS; r++){
        for(var c = 0; c < 5; c++){
            var box = document.getElementById("box" + r + "_" + c);

            if(r === attempts){
                box.disabled = false;   
            } else {
                box.disabled = true;    
            }
        }
    }
}

function checkGuess(){
    if(attempts >= MAXATTEMPTS){
        return;
    }

    var guess = getGuess();

    colorBoxes(guess);
    lockRow(attempts);

    if(guess === secretWord){
        var sound = document.getElementById("winSound");
        sound.play();

        document.getElementById("message").innerText =  "You WON! Word was " + secretWord;
        return;
    }

    attempts++;
    updateRowAccess();

    if(attempts >= MAXATTEMPTS){
        var sound = document.getElementById("lostSound");
        sound.play();

        document.getElementById("message").innerText ="You LOST! Word was " + secretWord;
    }
}

function moveNext(row, col){
    var currentBox = document.getElementById("box" + row + "_" + col);

    if(currentBox.value.length === 1){
        if(col < 4){
            document.getElementById("box" + row + "_" + (col + 1)).focus();
        }
    }
}

function moveBack(e, row, col){
    if(e.key === "Backspace"){
        var currentBox = document.getElementById("box" + row + "_" + col);

        if(currentBox.value === "" && col > 0){
            document.getElementById("box" + row + "_" + (col - 1)).focus();
        }
    }
}


function resetGame(){
    secretWord = selectWord();
    attempts = 0;

    document.getElementById("game").innerHTML = "";
    document.getElementById("message").innerText = "";

    createBoard();
    updateRowAccess();
}

resetGame();