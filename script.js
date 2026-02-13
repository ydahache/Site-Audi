const { element } = require("prop-types");

document.body.onload=function() {
    nbr = 17;
    p = 0;
    container=document.getElementById('container');
    g=container=document.getElementById('g');
    d=container=document.getElementById('d');
    container.style.with=(800+nb) + 'px';
    for(i=1;i<nbr;i++){
        div = document.createElement("div");
        div.className="photo";
        div.style.backgroundImage="url('images/im"+i+".jpg')";
        container.appendChild(div);
    }
    g.onclick=function() {
        p--;
        container.style.transform= "translate("+p*800+"px)";
    }
}
    
