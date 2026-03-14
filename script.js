function redPressed() 
{
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor="#990000";
    document.body.style.color = "black";

    document.getElementById("headerText").textContent = "JACKPOT!";

    let links = document.querySelectorAll("a");
    links.forEach(function(link) 
    {
        link.style.color = "black";
    });

    let boxes = document.querySelectorAll(".grid-container div, .grid-container main, .grid-container section, .grid-container footer");

    boxes.forEach(function(box)
    {
        box.style.borderColor = "black";
    });

}

function bluePressed() 
{
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "#004466";
    document.body.style.color = "#b3e6ff";

    document.getElementById("headerText").textContent = "SHOW ME YOUR MOTIVATION!";

    let links = document.querySelectorAll("a");
    links.forEach(function(link) 
    {
        link.style.color = "#b3e6ff";
    });

    let boxes = document.querySelectorAll(".grid-container div, .grid-container main, .grid-container section, .grid-container footer");

    boxes.forEach(function(box)
    {
        box.style.borderColor = "#b3e6ff";
    });
}








