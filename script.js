const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d"); 
ctx.fillStyle = "purple";

function sleep(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}

const yAcc = 9.8;
let y = 0;
let yVel = 0;

let px = 0;
let py = 0;
let pz = 0;
let p1h = (Math.random()*1000)%250
let p2h = 370-p1h

let p3h = (Math.random()*1000)%250
let p4h = 370-p3h

let p5h = (Math.random()*1000)%250
let p6h = 370-p5h

document.onkeydown = ()=>{
    yVel = -45;
}

let count = 0;

let flagy,flagz = 0;

async function main(){
    for(let i=0,j=0,k=0,l=0;; i++,j++,k++,l++){

        if(y<0 ){ y=0; yVel = 0 }
        if(y>canvas.height-50) {
            y=y-50;
            yVel = 0;
        }

        yVel += 0.333*yAcc;
        y += yVel * 0.333;
        ctx.fillRect(0,y,70,70);

        px = canvas.width-j*5;
        if(flagy){
            py = canvas.width-k*5;
        }else{
            py = canvas.width-k*5+350;
        }
        if(flagz){
            pz = canvas.width-l*5;
        }else {
            pz = canvas.width-l*5+700;
        }
        
        if(px<-100){ 
            count++;
            p1h=(Math.random()*1000)%250;
            p2h=370-p1h;
            j=0;
        }
        if(py<-100) {
            count++;
            p3h=(Math.random()*1000)%250;
            p4h=370-p3h;
            flagy=1;
            k=0;
        }
        if(pz<-100){
            count++;
            p5h=(Math.random()*1000)%250;
            p6h=370-p5h;
            flagz = 1;
            l=0;
        }


        ctx.fillRect(px,0,100,p1h);
        ctx.fillRect(px,canvas.height-p2h,100,p2h);  

        ctx.fillRect(py,0,100,p3h);
        ctx.fillRect(py,canvas.height-p4h,100,p4h); 

        ctx.fillRect(pz,0,100,p5h);
        ctx.fillRect(pz,canvas.height-p6h,100,p6h);

        if(px<=70 && (y<p1h || y+70>canvas.height-p2h)&& px>-100){

            console.log("x")

            document.getElementById("gameOver").innerHTML = "Game Over";
            break;
        }

        if(py<=70 && (y<p3h || y+70>canvas.height-p4h)&& py>-100){

            console.log("y")

            document.getElementById("gameOver").innerHTML = "Game Over";
            break;
        }

        if(pz<=70 && (y<p5h || y+70>canvas.height-p6h)&& pz>-100){

            console.log("z");

            document.getElementById("gameOver").innerHTML = "Game Over";
            break;
        }

        await sleep(33.3);

        document.getElementById("count").innerText = "count : "+count;

        ctx.clearRect(0,0,canvas.width,canvas.height);

    }
}

main();