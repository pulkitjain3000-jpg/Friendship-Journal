/* ===========================================================
   THE FRIENDSHIP JOURNAL
   SCRIPT.JS
   PART 1
=========================================================== */

let currentPage = "cover";

/* -----------------------------
   PAGE NAVIGATION
------------------------------ */

function showPage(pageId){

    const current = document.querySelector(".page.active");

    const next = document.getElementById(pageId);

    if(current === next) return;

    current.style.zIndex = 1;
    next.style.zIndex = 2;

    next.classList.add("active");

    current.style.transform = "translateX(-100%)";
    current.style.opacity = "0";

    setTimeout(()=>{

        current.classList.remove("active");

        current.style.transform = "translateX(100%)";

        current.style.opacity = "0";

    },550);

}


/* -----------------------------
   START BUTTON
------------------------------ */

document
.getElementById("startJourney")
.addEventListener("click",()=>{

    showPage("welcome");

});


/* -----------------------------
   NEXT BUTTONS
------------------------------ */

document
.querySelectorAll(".next")
.forEach(button=>{

    button.addEventListener("click",()=>{

        showPage(

            button.dataset.next

        );

    });

});


/* -----------------------------
   CHAPTER BUTTONS
------------------------------ */

document
.querySelectorAll(".chapter")
.forEach(button=>{

    button.addEventListener("click",()=>{

        if(button.disabled) return;

        showPage(

            button.dataset.next

        );

    });

});



/* ===========================================================
   PASSWORD VAULT
=========================================================== */

const PASSWORD = "ched"; // Later this will come from config.js

const passwordBox =
document.getElementById("password");

const unlockButton =
document.getElementById("unlock");

const passwordStatus =
document.getElementById("passwordStatus");

unlockButton.addEventListener("click",()=>{

    if(

        passwordBox.value.trim().toLowerCase()

        ===

        PASSWORD.toLowerCase()

    ){

        passwordStatus.innerHTML="✅ Correct!";

        passwordStatus.style.color="green";

        setTimeout(()=>{

            showPage("lab");

        },900);

    }

    else{

        passwordStatus.innerHTML="❌ Wrong password.";

        passwordStatus.style.color="crimson";

        passwordBox.value="";

    }

});



/* ===========================================================
   FRIENDSHIP DIAGNOSIS
=========================================================== */

const diagnosisButton =
document.getElementById("runDiagnosis");

const diagnosisResult =
document.getElementById("diagnosisResult");

diagnosisButton.addEventListener("click",()=>{

const scanner=document.getElementById("scanner");

const status=document.getElementById("scanStatus");

scanner.classList.add("scanRunning");

let messages=[

"Checking loyalty... ❤️",

"Counting shared memories... 📸",

"Calculating trust level... 🤝",

"Measuring laughter... 😂",

"Looking for fake friends... 👀"

];

let i=0;

status.innerHTML=messages[0];

const interval=setInterval(()=>{

i++;

if(i<messages.length){

status.innerHTML=messages[i];

}

},900);

setTimeout(()=>{

clearInterval(interval);

scanner.classList.remove("scanRunning");

diagnosisResult.innerHTML=`

<div class="resultCard">

<h3>Test Complete 📝</h3>

<div class="score">

You scored 99.98%

</div>

<p>

✔ Implicit Saga

<br><br>

✔ Singing/Dancing/Bckchodi vibe check

<br><br>

✔ Lets Gooooehhh check

<br><br>

💡 Recommended Treatment:

<br>

🫂 Make him "Saga" explicitly

<br>

⏩ Continue making memories.

</p>

</div>

`;

status.innerHTML="Diagnosis Complete";

},5000);

});



/* ===========================================================
   FRIENDSHIP CONTRACT
=========================================================== */

const renewButton =
document.getElementById("renew");

renewButton.addEventListener("click",()=>{

    const checks =
    document.querySelectorAll(
        "#contract input[type='checkbox']"
    );

    let allChecked=true;

    checks.forEach(c=>{

        if(!c.checked){

            allChecked=false;

        }

    });

    const friendName =
    document.getElementById("friendName");

    if(friendName.value===""){

        alert("Please enter your name.");

        return;

    }

    if(!allChecked){

        alert("Tick all promises first ❤️");

        return;

    }

    renewButton.innerHTML="❤️ Friendship Renewed ❤️";

    renewButton.style.background="#9be59b";

    setTimeout(()=>{

        showPage("letter");

    },1500);

});



/* ===========================================================
   RESTART
=========================================================== */

document
.getElementById("restart")
.addEventListener("click",()=>{

    location.reload();

});
/* ===========================================================
   PART 2
   INTERACTIONS
=========================================================== */

/* ---------- Museum ---------- */

document
/* ===========================================
MUSEUM FLIP
=========================================== */

document
.querySelectorAll(".memory")
.forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("flipped");

});

});



/* ---------- Wrong Password Shake ---------- */

unlockButton.addEventListener("click",()=>{

if(passwordBox.value.toLowerCase()!=PASSWORD.toLowerCase()){

passwordBox.classList.add("shake");

setTimeout(()=>{

passwordBox.classList.remove("shake");

},350);

}

});



/* ---------- Diagnosis Animation ---------- */

diagnosisButton.addEventListener("click",()=>{

diagnosisResult.classList.add("scan");

setTimeout(()=>{

diagnosisResult.classList.remove("scan");

},3000);

});



/* ---------- Contract ---------- */

renewButton.addEventListener("click",()=>{

    const checks=document.querySelectorAll(
        "#contract input[type='checkbox']"
    );

    let ok=true;

    checks.forEach(c=>{

        if(!c.checked){

            ok=false;

        }

    });

    const friendName=
    document.getElementById("friendName");

    if(friendName.value.trim()==""){

        alert("Please enter your name ❤️");

        return;

    }

    if(!ok){

        alert("You must accept all friendship promises 😊");

        return;

    }

    document
    .getElementById("approvedStamp")
    .classList.add("show");

    renewButton.disabled=true;

    renewButton.innerHTML="Friendship Renewed ❤️";

    setTimeout(()=>{

        showPage("letter");

    },2200);

});
/* ==========================================
REAL SCRATCH CARD
========================================== */

const canvas =
document.getElementById("scratchCanvas");

const ctx =
canvas.getContext("2d");

function setupScratch(){

    canvas.width =
    canvas.offsetWidth;

    canvas.height =
    canvas.offsetHeight;

    ctx.fillStyle="#bfbfbf";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle="#555";

    ctx.font="28px Patrick Hand";

    ctx.textAlign="center";

    ctx.fillText(

        "Scratch Here ❤️",

        canvas.width/2,

        canvas.height/2

    );

}

setupScratch();

ctx.globalCompositeOperation="destination-out";

let scratching=false;

function scratch(x,y){

    ctx.beginPath();

    ctx.arc(x,y,22,0,Math.PI*2);

    ctx.fill();

    checkScratchProgress();

}

/* ---------- Mouse ---------- */

canvas.addEventListener("mousedown",()=>{

scratching=true;

});

canvas.addEventListener("mouseup",()=>{

scratching=false;

});

canvas.addEventListener("mousemove",(e)=>{

if(!scratching)return;

const rect=canvas.getBoundingClientRect();

scratch(

e.clientX-rect.left,

e.clientY-rect.top

);

});

/* ---------- Touch ---------- */

canvas.addEventListener("touchstart",()=>{

scratching=true;

});

canvas.addEventListener("touchend",()=>{

scratching=false;

});

canvas.addEventListener("touchmove",(e)=>{

if(!scratching)return;

const rect=canvas.getBoundingClientRect();

const touch=e.touches[0];

scratch(

touch.clientX-rect.left,

touch.clientY-rect.top

);

e.preventDefault();

});
/* =====================================================
SECRET ENVELOPE
===================================================== */

const envelope =
document.getElementById("envelope");

const vaultContent =
document.getElementById("vaultContent");

envelope.addEventListener("click",()=>{

    envelope.style.display="none";

    vaultContent.style.display="block";

});
/* =====================================================
FINAL LETTER
===================================================== */

const envelopeLetter =
document.getElementById("letterEnvelope");

const letterContent =
document.getElementById("letterContent");

const typedLetter =
document.getElementById("typedLetter");

const finalMessage =

`Thank you for being exactly who you are!

I know I haven't said it enough, 
but you are very important in my
life.

You bring out the best version of me, and I am not 
just saying this for the sake of it.

You made me realize that...
Its okay to dance
Its okay to sing
Its okay to play sports
Its okay to try stand-up comedy
Its okay to write poem
Its okay to do everything that the young Pulkit liked,
But was denied.

You have changed the way how I think 
and see this world.

Thank you for being the kind of friend
everyone wishes they had.

Thank you for all the laughs,
the memories,
the support,
and even the stupid conversations.

I hope this little journal
made you smile.

Happy Friendship Day ❤️`;

envelopeLetter.addEventListener("click",()=>{

    envelopeLetter.style.display="none";

    letterContent.style.display="block";

    typeLetter();

});

function typeLetter(){

    typedLetter.innerHTML="";

    let i=0;

    const typing=setInterval(()=>{

        typedLetter.innerHTML+=

        finalMessage.charAt(i);

        i++;

        if(i>=finalMessage.length){

            clearInterval(typing);

            confettiBurst();

        }

    },28);

}
/* =====================================================
CONFETTI
===================================================== */

function confettiBurst(){

    for(let i=0;i<40;i++){

        const c=document.createElement("div");

        c.className="confetti";

        c.style.left=Math.random()*100+"vw";

        c.style.animationDelay=Math.random()+"s";

        c.style.background=

        ["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#ff8fab"][

        Math.floor(Math.random()*5)

        ];

        document.body.appendChild(c);

        setTimeout(()=>{

            c.remove();

        },4000);

    }

}
/* ==========================================
CHECK SCRATCH PROGRESS
========================================== */

let cardRevealed = false;

function checkScratchProgress(){

    if(cardRevealed) return;

    const imageData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    ).data;

    let transparentPixels = 0;

    for(let i = 3; i < imageData.length; i += 4){

        if(imageData[i] === 0){

            transparentPixels++;

        }

    }

    const totalPixels = canvas.width * canvas.height;

    const percent = transparentPixels / totalPixels;

    if(percent > 0.70){

        cardRevealed = true;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

}