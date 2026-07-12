const birthday=new Date("July 13,2026 00:00:00").getTime();

const countdownPage=document.getElementById("countdownPage");
const birthdayPage =document.getElementById("birthdayPage");

const day=document.getElementById("days");
const hours=document.getElementById("hours");
const minutes=document.getElementById("minutes");
const seconds=document.getElementById("seconds");

const timer=setInterval(function(){
    const now =new Date ().getTime();
    const distance =birthday-now;
    if (distance <=0 ){
        clearInterval(timer);

        countdownPage.style.display="none";
        birthday.style.display="block";
        startAnimation();
        return;
    }
    days.innerHTML=Math.floor(
        distance/(1000*60*60*24)
    );
    hours.innerHTML=Math.floor(
        (distance%(1000*60*60*24))/
        (1000*60*60)
    );
    minutes.innerHTML=Math.floor(
        (distance%(1000*60*60))/
        (1000*60)
    );
    seconds.innerHTML=Math.floor(
        (distance%(1000*60))/1000
    );
},1000)

function startAnimation(){
    document.body.style.background="llinear-gradient(135deg,#ff4fa3,#7c3aed,#312e81";
}


const musicBtn = document.getElementById("musicBtn");
const music = new Audio("Happy-Birthday.mp3"); 
music.loop = true; 

musicBtn.addEventListener("click", function () {
    if (music.paused) { 
        music.play(); 
        musicBtn.innerHTML = "⏸ Pause Music"; 
    } else { 
        music.pause(); 
        musicBtn.innerHTML = "🎵 Play Music"; 
    } 
}); 
function createBalloon() { 
    const balloon = document.createElement("div"); 
    balloon.innerHTML = "🎈"; 
    balloon.style.position = "fixed"; 
    balloon.style.left = Math.random() * 100 + "vw"; balloon.style.bottom = "-70px"; 
    balloon.style.fontSize = (30 + Math.random() * 30) + "px"; 
    balloon.style.pointerEvents = "none"; 
    balloon.style.animation = "fly 8s linear forwards"; 

    document.body.appendChild(balloon); 
    
    setTimeout(() => { 
        balloon.remove(); 
    }, 8000); 
} 

setInterval(createBalloon, 700); 

const photos = document.querySelectorAll(".gallery img"); 
photos.forEach(function(photo,index){
    photo.style.opcticy="0";
    photo.style.transform="translateY(50px)";

    setTimeout(function(){
        photo.style.transition="1s";
        photo.style.opcticy="1";
        photo.style.transform="translateY(0)";
    },index*700);
});

function confetti(){
    const conf =document.createElement("div");
    conf.innerHTML=" 🎉";

    conf.style.position="fixed";
    conf.style.left=Math.random()*100+"vw";
    conf.style.top="-60px";
    conf.style.fontSize=(20+Math.random()*20)+"px";
    conf.style.animation="fall 4s linear forwards";

    document.body.appendChild(conf);
    setTimeout(() =>{
        conf.remove();
    },4000);
}

setInterval(confetti,250);