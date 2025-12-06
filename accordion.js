function onClick(target)
{
    console.log("Click!");
    console.log(target);

    const sections = document.getElementsByClassName("accordion-section");

    for(var i = 0; i < sections.length; i++)
    {  
        sections[i].style.contentVisibility = "hidden";
    }

    const section = document.getElementById(target);
    section.style.contentVisibility = "visible";
        // if(section.style.contentVisibility === "visible")
        // {
        //     section.style.contentVisibility = "hidden";
        // }
        // else
        // {
        //     section.style.contentVisibility = "visible";
        // }
}