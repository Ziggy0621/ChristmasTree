const languages = [

    "Ti amo",                      // Italian
    "我爱你",                       // Chinese
    "Të dua",                      // Albanian
    "Te amo",                      // Spanish
    "Je t’aime",                   // French
    "愛してる",                     // Japanese
    "Σε αγαπώ",                    // Greek
    "أحبك",                        // Arabic
    "Szeretlek",                   // Hungarian
    "Ljubim te",                   // Slovenian
    "Volim te",                    // Croatian
    "Miluji tě",                   // Czech
    "Ľúbim ťa",                    // Slovak
    "Mahal kita",                  // Tagalog
    "Te iubesc",                   // Romanian
    "Kocham cię",                  // Polish
    "მიყვარხარ",                    // Georgian
    "Обичам те",                   // Bulgarian
    "Волим те",                    // Serbian
    "Nakupenda",                   // Swahili
    "Eu te amo",                   // Portuguese
    "Seni seviyorum",              // Turkish
    "Ich liebe dich",              // German
    "Я тебя люблю",                // Russian
    "Aku cinta kamu",              // Indonesian
    "ผมรักคุณ",                     // Thai
    "Ik hou van jou",              // Dutch
    "Jag älskar dig",              // Swedish
    "Jeg elsker dig",              // Danish
    "Jeg elsker deg",              // Norwegian
    "Rakastan sinua",              // Finnish
    "Ég elska þig",                // Icelandic
    "Ես քեզ սիրում եմ",            // Armenian
    "دوستت دارم",                   // Persian
    "אני אוהב אותך",                // Hebrew
    "मैं तुमसे प्यार करता हूँ",       // Hindi
    "আমি তোমাকে ভালোবাসি",           // Bengali
    "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",        // Punjabi
    "நான் உன்னை காதலிக்கிறேன்",      // Tamil
    "నేను నిన్ను ప్రేమిస్తున్నాను",    // Telugu
    "म तिमीलाई माया गर्छु",           // Nepali
    "Ek is lief vir jou",          // Afrikaans
    "Ngiyakuthanda",               // Zulu
    "Aloha wau iā ʻoe",            // Hawaiian
    "Aš tave myliu",               // Lithuanian
    "Ma armastan sind",            // Estonian


    // Special languages at the bottom

    "Kuv hlub koj",                // Hmong
    "사랑해",                       // Korean
    "Anh yêu em",                  // Vietnamese
    "I love you"                   // English

];



function createTree() {

    let tree = document.getElementById("tree");

    tree.innerHTML = "";

    let totalWords = languages.length;

    let treeHeight = 380;

    let maxRadius = 210;



    if (window.innerWidth <= 600) {

        treeHeight = 300;

        maxRadius = Math.min(
            130,
            window.innerWidth * 0.30
        );
    }


    for (let i = 0; i < totalWords; i++) {

        let word = document.createElement("div");

        let text = document.createElement("span");

        word.className = "word";




        text.textContent = languages[i];

        word.appendChild(text);



        let progress = i / (totalWords - 1);

        let y = progress * treeHeight;



        let radius = 9 + progress * maxRadius;



        let angle = i * 0.95;



        let x = Math.cos(angle) * radius;

        let z = Math.sin(angle) * radius;



        word.style.transform =

            "translate3d(" +

            x + "px, " +

            y + "px, " +

            z + "px) translateX(-50%)";



        if (i >= totalWords - 4) {

            word.classList.add("special");
        }



        else if (i % 7 == 0) {

            word.classList.add("red");
        }

        else if (i % 3 == 0) {

            word.classList.add("gold");
        }

        else {

            word.classList.add("green");
        }


        tree.appendChild(word);
    }
}


function toggleRotation() {

    let tree = document.getElementById("tree");

    let button =
        document.getElementById("rotationButton");

    tree.classList.toggle("paused");


    if (tree.classList.contains("paused")) {

        button.textContent = "Resume Rotation";
    }

    else {

        button.textContent = "Pause Rotation";
    }
}

let firstPlay = true;

function toggleMusic() {

    let music = document.getElementById("music");

    let button =
        document.getElementById("musicButton");


    if (music.paused) {

        if(firstPlay) {
            music.currentTime = 0.05;
        }

        music.play().then(function() {
        
            firstPlay = false;

            button.textContent = " || Pause Music";
        }).catch(function() {

            alert(
                    "Unable to play music. " +
                    "Please check your song.mp3 file."
                );
            });
    }

    else {

        music.pause();

        button.textContent = "🎵 Play Music";
    }
}


function changeVolume(volume) {

    let music = document.getElementById("music");

    let volumeText =
        document.getElementById("volumeText");


    music.volume = Number(volume);


    volumeText.textContent =

        Math.round(volume * 100) + "%";
}


function showMessage() {

    let message =
        document.getElementById("message");

    message.style.display = "block";


    message.scrollIntoView({

        behavior: "smooth"
    });
}


function closeMessage() {

    let message =
        document.getElementById("message");

    message.style.display = "none";


    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });
}



function createSnow() {

    let snow = document.getElementById("snow");


    for (let i = 0; i < 60; i++) {

        let snowflake =
            document.createElement("div");

        snowflake.className = "snowflake";

        snowflake.textContent = "❄";


        snowflake.style.left =

            Math.random() * 100 + "vw";


        snowflake.style.fontSize =

            Math.random() * 12 + 5 + "px";


        snowflake.style.animationDuration =

            Math.random() * 6 + 5 + "s";


        snowflake.style.animationDelay =

            Math.random() * -10 + "s";


        snowflake.style.opacity = Math.random();


        snow.appendChild(snowflake);
    }
}

function updateWordVisibility() {

    let words = document.querySelectorAll(".word");

    let tree = document.getElementById("tree");

    let matrix = new DOMMatrix(
        getComputedStyle(tree).transform
    );

    words.forEach(function(word) {

        let position = new DOMMatrix(
            getComputedStyle(word).transform
        );

        let rotated = matrix.multiply(position);

        let depth = rotated.m43;

        let opacity = (depth + 60) / 120;

        opacity = Math.max(
            0.12,
            Math.min(1, opacity)
        );

        word.querySelector("span").style.opacity =
            opacity;

    });

    requestAnimationFrame(updateWordVisibility);
}


createTree();

createSnow();


changeVolume(0.5);

updateWordVisibility();

window.addEventListener("resize", createTree);