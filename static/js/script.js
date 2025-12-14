// AI BACKGROUND
const canvas = document.getElementById("ai-bg");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let w,h,nodes=[];

    function resize(){
        w=canvas.width=window.innerWidth;
        h=canvas.height=window.innerHeight;
    }
    resize(); window.onresize=resize;

    for(let i=0;i<60;i++){
        nodes.push({
            x:Math.random()*w,
            y:Math.random()*h,
            vx:(Math.random()-0.5)*0.4,
            vy:(Math.random()-0.5)*0.4
        });
    }

    function draw(){
        ctx.clearRect(0,0,w,h);
        nodes.forEach(a=>{
            a.x+=a.vx; a.y+=a.vy;
            if(a.x<0||a.x>w)a.vx*=-1;
            if(a.y<0||a.y>h)a.vy*=-1;

            nodes.forEach(b=>{
                let d=Math.hypot(a.x-b.x,a.y-b.y);
                if(d<120){
                    ctx.strokeStyle=`rgba(0,245,160,${1-d/120})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x,a.y);
                    ctx.lineTo(b.x,b.y);
                    ctx.stroke();
                }
            });
        });
        requestAnimationFrame(draw);
    }
    draw();
}

// SCROLL REVEAL
const observer=new IntersectionObserver(e=>{
    e.forEach(i=>{
        if(i.isIntersecting) i.target.classList.add("active");
    });
},{threshold:0.15});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

// MODAL
const modal=document.getElementById("workModal");
const mt=document.getElementById("modalTitle");
const md=document.getElementById("modalDesc");

document.querySelectorAll(".learn-more").forEach(btn=>{
    btn.onclick=()=>{
        mt.innerText=btn.dataset.title;
        md.innerText=btn.dataset.desc;
        modal.style.display="flex";
    };
});

document.querySelector(".close").onclick=()=>modal.style.display="none";
window.onclick=e=>{if(e.target==modal)modal.style.display="none";}

//document.addEventListener("DOMContentLoaded", function () {
//    // Collapsible "Learn More" descriptions
//    const learnBtns = document.querySelectorAll(".learn-more");
//    learnBtns.forEach(btn => {
//        btn.addEventListener("click", () => {
//            const desc = btn.nextElementSibling;
//            if(desc.style.maxHeight){
//                desc.style.maxHeight = null;
//            } else {
//                desc.style.maxHeight = desc.scrollHeight + "px";
//            }
//        });
//    });
//});
//
//
////function toggleInfo() {
////    const content = document.getElementById('moreInfo');
////    content.style.display = content.style.display === 'block' ? 'none' : 'block';
////}
////
////document.addEventListener("DOMContentLoaded", function () {
////    // Hover effect already done in CSS
////    // Optional: Add collapsible animation for future sections
////    const collapsibles = document.querySelectorAll(".collapsible");
////    collapsibles.forEach(coll => {
////        coll.addEventListener("click", function () {
////            this.classList.toggle("active");
////            const content = this.nextElementSibling;
////            if (content.style.maxHeight) {
////                content.style.maxHeight = null;
////            } else {
////                content.style.maxHeight = content.scrollHeight + "px";
////            }
////        });
////    });
////});
