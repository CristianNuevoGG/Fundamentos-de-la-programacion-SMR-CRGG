let piece="X";
let movements="0";
function jugar(box){
   if (box.innerHTML==""){
   
    box.innerHTML=piece;
    if (piece=="X"){
        piece="O";
    }
    else{
        piece="X";
    }
    movements++;
    comprobacion();
}
else{
    alert("Qué intentas zorro");
}
}
function comprobacion(){
   let grid=document.querySelectorAll("div");

    if((grid[0].innerHTML=="X"&&grid[1].innerHTML=="X"&&grid[2].innerHTML=="X"||grid[3].innerHTML=="X"&&grid[4].innerHTML=="X"&&grid[5].innerHTML=="X"||grid[6].innerHTML=="X"&&grid[7].innerHTML=="X"&&grid[8].innerHTML=="X"||grid[0].innerHTML=="X"&&grid[3].innerHTML=="X"&&grid[6].innerHTML=="X"||grid[1].innerHTML=="X"&&grid[4].innerHTML=="X"&&grid[7].innerHTML=="X"||grid[2].innerHTML=="X"&&grid[5].innerHTML=="X"&&grid[8].innerHTML=="X"||
        grid[0].innerHTML=="X"&&grid[4].innerHTML=="X"&&grid[8].innerHTML=="X"||grid[2].innerHTML=="X"&&grid[4].innerHTML=="X"&&grid[6].innerHTML=="X")){
           
            if(confirm("Gana X, ¿Quieres volver a jugar?")){
                document.location.reload();
            }
            else{
                document.location="https://www.google.com";
            }

    }
    if((grid[0].innerHTML=="O"&&grid[1].innerHTML=="O"&&grid[2].innerHTML=="O"||grid[3].innerHTML=="O"&&grid[4].innerHTML=="O"&&grid[5].innerHTML=="O"||grid[6].innerHTML=="O"&&grid[7].innerHTML=="O"&&grid[8].innerHTML=="O"||grid[0].innerHTML=="O"&&grid[3].innerHTML=="O"&&grid[6].innerHTML=="O"||grid[1].innerHTML=="O"&&grid[4].innerHTML=="O"&&grid[7].innerHTML=="O"||grid[2].innerHTML=="O"&&grid[5].innerHTML=="O"&&grid[8].innerHTML=="O"||grid[0].innerHTML=="O"&&grid[4].innerHTML=="O"&&grid[8].innerHTML=="O"||grid[2].innerHTML=="O"&&grid[4].innerHTML=="O"&&grid[6].innerHTML=="O")){
            if(confirm("Gana O, ¿Quieres volver a jugar?")){
                document.location.reload();
            }
            else{
                document.location="https://www.apajcm.com/directorio/judicial/centros-penitenciarios-madrid-y-comunidad-autonoma/";
            }

        }




    
if(movements==9) alert("La partida ha terminado, empate");
    }
