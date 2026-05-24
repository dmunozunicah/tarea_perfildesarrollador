

document.addEventListener("DOMContentLoaded", ()=>{

    let miCarusel = new Carousel("caruselPrincipal");
    miCarusel.init();

    iniciarValidaciones();

});

class Carousel{

    constructor(carouselId,tickTimeInSeconds=3){

        this.carouselHolder=document.getElementById(carouselId);
        this.track=this.carouselHolder.querySelector(".track");
        this.slides=[...this.track.querySelectorAll(".slide")];

        this.minLimit=0;
        this.maxLimit=this.slides.length-1;

        this.currentIndex=0;
        this.tickTime=tickTimeInSeconds*1000;

        this.tickerId=null;
        this.direction=1;
    }

    init(){

        this.generateNavigationUI();
        this.tick();

    }

    tick(){

        this.tickerId=setTimeout(()=>{

            this.moveNext();
            this.tick();

        },this.tickTime);

    }

    moveNext(){

        let tmpNewIndex=this.currentIndex+this.direction;

        if(tmpNewIndex>this.maxLimit){

            tmpNewIndex=this.maxLimit-1;
            this.direction=-1;

        }

        if(tmpNewIndex<this.minLimit){

            tmpNewIndex=this.minLimit+1;
            this.direction=1;

        }

        this.moveTo(tmpNewIndex);

    }

    moveTo(newIndex){

        this.currentIndex=newIndex;
        this.track.style.left=`${-100*this.currentIndex}vw`;

    }

    generateNavigationUI(){

        let btnLeft=document.createElement("button");
        let btnRight=document.createElement("button");

        btnLeft.classList.add("carousel-btn","btnleft");
        btnRight.classList.add("carousel-btn","btnright");

        btnLeft.textContent="<";
        btnRight.textContent=">";

        btnLeft.addEventListener("click",()=>{

            clearTimeout(this.tickerId);

            if(this.currentIndex>0){

                this.moveTo(this.currentIndex-1);

            }

            this.tick();

        });

        btnRight.addEventListener("click",()=>{

            clearTimeout(this.tickerId);

            if(this.currentIndex<this.maxLimit){

                this.moveTo(this.currentIndex+1);

            }

            this.tick();

        });

        this.carouselHolder.appendChild(btnLeft);
        this.carouselHolder.appendChild(btnRight);

    }

}


// ==================== VALIDADOR ====================

function iniciarValidaciones(){

let formulario=document.getElementById("contactForm");
let nombreCompletoInput=document.getElementById("txtNombre");
let correoElectronico=document.getElementById("txtCorreoElectronico");
let submitButton=document.getElementById("btnEnviar");

const regexIsEmpty=/^\s*$/;
const regexIsEmail=/^[\w.-]+@[\w.-]+\.\w{2,}$/;


submitButton.addEventListener("click",(e)=>{

e.preventDefault();

document.querySelectorAll(".error-text")
.forEach(el=>el.remove());

document.querySelectorAll(".error")
.forEach(el=>el.classList.remove("error"));

let objErrores={};
let formularioValido=true;

if(regexIsEmpty.test(nombreCompletoInput.value)){

objErrores["txtNombreDiv"]={

error:"Nombre completo no puede estar vacío.",
input:nombreCompletoInput

};

formularioValido=false;

}

if(!regexIsEmail.test(correoElectronico.value)){

objErrores["txtCorreoDiv"]={

error:"Correo no válido.",
input:correoElectronico

};

formularioValido=false;

}

if(formularioValido){

formulario.submit();

}
else{

Object.entries(objErrores).forEach(err=>{

let[key,obj]=err;

obj.input.classList.add("error");

let container=document.getElementById(key);

let errorSpan=document.createElement("div");

errorSpan.innerText=obj.error;

errorSpan.classList.add("error-text");

container.appendChild(errorSpan);

});

}

});

}