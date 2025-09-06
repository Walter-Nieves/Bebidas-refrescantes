const btnIzq = document.getElementById("btn-left");
const btnDer = document.getElementById("btn-right");
// estas variables son para mover las diferentes pantallas de manera tactil en los celulares
let empezarToqueX=0;
let empezarToqueY=0;
let finalizarToqueX=0;
let finalizarToqueY=0;


const vistas = {
  vista_actual: 0,
  informacion: [
    {
      titulo: "Pear",
      color_titulo: "#03403f",
      color_fondo: "#c9e78a",
      color_boton: "#e6ffde",
      seccion: "sect-pear",
    },
    {
      titulo: "Apple",
      color_titulo: "#ec4458",
      color_fondo: "#ffb2b2",
      color_boton: "#f2675a",
      seccion: "sect-apple",
    },
    {
      titulo: "Exotic",
      color_titulo: "#6464ff",
      color_fondo: "#c1bff2",
      color_boton: "#9590f1",
      seccion: "sect-exotic",
    },
  ],
};

vistas.informacion.forEach((elemento) => {
  document.getElementById(elemento.seccion).style.backgroundColor = elemento.color_fondo;
  document.getElementById(elemento.seccion).innerHTML += `<h2 style="opacity:0;">${elemento.titulo}</h2> `;
});

//  esta es la otra manera de hacer que la clase mostrar-h2 y ocultar-h2 afecten el proyecto , con esto no hariamos
// la function animar_h2
// document.getElementById(vistas.informacion[vistas.vista_actual].seccion).querySelector("h2").className="mostrar-h2"

animar("mostrar-views");

document.addEventListener(
  "keydown",
  (event)=>{
    if (event.key == "ArrowLeft"){
      ir_a_izquierda()
    }
    if (event.key == "ArrowRight"){
      ir_a_derecha()
  }
  }

)

function animar(clase_animada) {
  //informacion con la que dispongo
  let toda_la_info = vistas.informacion;
  let vistas_que_quiero = vistas.vista_actual;
  // la convierto para empezar a buscar
  let info_que_quiero = toda_la_info[vistas_que_quiero];
  let id_que_quiero = info_que_quiero.seccion;
  // ya las encontre
  let seccion = document.getElementById(id_que_quiero);

  seccion.className = clase_animada;
}

actualizar_vista();

// con la siguiente opcion es para que la imagen se mueva por si sola cada determidano tiempo
let direccion= 1

setInterval(
  () => {
  if (direccion == 1) {
    ir_a_derecha();
    if (vistas.vista_actual == vistas.informacion.length - 1) {
      direccion = -1
    }
  } else {
    ir_a_izquierda()
    if (vistas.vista_actual == 0) {
      direccion = 1
    }
  }
  // aca se coloca el tiempo en milisegundos siempre por defecto es en milisegundos
}, 10000);

btnDer.addEventListener("click",ir_a_derecha);

function ir_a_derecha() {
  if (vistas.vista_actual < vistas.informacion.length - 1) {
    animar("ocultar-views");
    vistas.vista_actual++;
    animar("mostrar-views");
    actualizar_vista();
  }
}
btnIzq.addEventListener("click",ir_a_izquierda);

function ir_a_izquierda() {
  if (vistas.vista_actual > 0) {
    animar("ocultar-views");
    vistas.vista_actual--;
    animar("mostrar-views");
    actualizar_vista();
  }
}


// pregunta ? verdadero : falso
// alt + shift + f para organizar el codigo

// se crea la funcion fuera de los botones btnDer y btnIzq para poder llamar la funcion en los dos botones
function actualizar_vista() {
  console.log(vistas.vista_actual);

  // los que estan comentados son otras maneras de hacer los condicionales

  // if(vistas.vista_actual >0 ){
  //     btnIzq.style.opacity=1
  // }else{
  //     btnIzq.style.opacity=0
  // }

  // vistas.vista_actual >0 ? btnIzq.style.opacity = 1 : btnIzq.style.opacity = 0

  btnIzq.style.visibility = vistas.vista_actual > 0 ? "visible" : "hidden";

  btnDer.style.visibility =
    vistas.vista_actual < vistas.informacion.length - 1 ? "visible" : "hidden";

  if (vistas.vista_actual < vistas.informacion.length - 1) {
    btnDer.style.setProperty(
      "--color-boton",
      vistas.informacion[vistas.vista_actual + 1].color_boton
    );
  }

  // podemos evitar el error del numero negativo en el arreglo con esta linea de codigo o con el condicional if , son dos maneras de hacerlo
  // btnIzq.style.setProperty("--color-boton", vistas.informacion.at(vistas.vista_actual - 1 ).color_boton);

  if (vistas.vista_actual > 0) {
    btnIzq.style.setProperty(
      "--color-boton",
      vistas.informacion[vistas.vista_actual - 1].color_boton
    );
  }

  //

  document.querySelector(".views").style.left = `${
    vistas.vista_actual * -100
  }%`;
  document.getElementById("etiquetas").style.left = `${
    vistas.vista_actual * -100
  }%`;

  // este codigo que sigue hace exactamente lo mismo que el anterior y no se rompe el codigo pq es exactamente la
  // misma funcion son dos maneras de hacerlo una con getElementById y otra con querySelector, con querySelector
  // podemos tomar las etiquetas con el nombre que tienen en html o en css

  document.querySelector('.lata img[alt="etiquetas"]').style.left = `${
    vistas.vista_actual * -100
  }%`;

  // con este condicional tambien se puede cambiar el color del h1 (Fruity) tener mucho cuidado con esta estructura
  // el orden de los if - else if - else y los iguales deben ser dos iguales en los parentesis

  //     if (vistas.vista_actual==0){
  //      document.querySelector("h1").style.color="#6464ff"
  //       }
  //     else if(vistas.vista_actual==1){
  //        document.querySelector("h1").style.color="#ec4458"

  //     }else{
  //  document.querySelector("h1").style.color="#6464ff"
  // };

  document.querySelector("h1").style.color =
    vistas.informacion[vistas.vista_actual].color_titulo;
}

// con estas dos funciones lo que hacemos es rodar las vistas con la mano cuando ya esten descargadas desde un celular
//document.addEventListener("touchstart" y document.addEventListener("touchend",

document.addEventListener("touchstart",
    (event)=>{
        empezarToqueX=event.changedTouches[0].clientX;
        empezarToqueY=event.changedTouches[0].clientY;
        console.log("starX=" , empezarToqueX)
        console.log("starY=" , empezarToqueY)

    }
)

document.addEventListener("touchend",
    (event)=>{
        finalizarToqueX=event.changedTouches[0].clientX;
        finalizarToqueY=event.changedTouches[0].clientY;
        console.log("endX=" , finalizarToqueX)
        console.log("endY=" , finalizarToqueY)

        if(empezarToqueX- finalizarToqueX>200){
            ir_a_derecha();
        }else if(empezarToqueX- finalizarToqueX<200){
            ir_a_izquierda();
        }else if(empezarToqueY- finalizarToqueY>200){
            ir_a_derecha();
        }else if(empezarToqueY - finalizarToqueY<200){
            ir_a_izquierda();
        }

    }
);
