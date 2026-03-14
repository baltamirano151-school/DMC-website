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
    document.body.style.backgroundColor = "#002b80";
    document.body.style.color = "#b30000";

    document.getElementById("headerText").textContent = "GIVE ME MORE POWER!";

    let links = document.querySelectorAll("a");
    links.forEach(function(link) 
    {
        link.style.color = "#b30000";
    });

    let boxes = document.querySelectorAll(".grid-container div, .grid-container main, .grid-container section, .grid-container footer");

    boxes.forEach(function(box)
    {
        box.style.borderColor = "#b30000";
    });
}
