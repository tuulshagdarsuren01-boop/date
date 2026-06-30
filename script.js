const pages = document.querySelectorAll(".page");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finish");

const dateInput = document.getElementById("date");

const resultDate = document.getElementById("resultDate");
const resultActivity = document.getElementById("resultActivity");

let selectedActivity = "";

function showPage(id) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// Yes
yesBtn.onclick = () => {
    showPage("page2");
};

// No button escapes
noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

});

// Continue
nextBtn.onclick = () => {

    if(dateInput.value==""){
        alert("Please choose a date ❤️");
        return;
    }

    showPage("page3");

};

// Activity
document.querySelectorAll(".activity").forEach(btn=>{

    btn.onclick=()=>{

        selectedActivity=btn.innerText;

        resultDate.innerHTML="📅 "+dateInput.value;
        resultActivity.innerHTML="🎬 "+selectedActivity;

        showPage("page4");

    }

});

// Floating hearts
const hearts=document.querySelector(".hearts");

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

},350);


// Finish
finishBtn.onclick = async () => {

const webhook = "https://discord.com/api/webhooks/1521406916214132826/XNZenDZoyYLrNAn1PWp8__PqmTQRZtsJzTYM0Sw7kJOgD4mILOPXPpuJSPOc-dro2_Dm";

const message = {

content:
`💖 **NEW DATE!**

📅 Date: ${dateInput.value}

🎬 Activity: ${selectedActivity}

🕒 ${new Date().toLocaleString()}
`

};

try{

await fetch(webhook,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(message)

});

alert("❤️ Date saved successfully!");

}catch{

alert("Couldn't send notification.");

}

};