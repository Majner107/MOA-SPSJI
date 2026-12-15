if("serviceWorker" in navigator){
    window.addEventListener("load",() => {
        navigator.serviceWorker.register("/sw.js")
        .then(registration => {
            console.log("Service Worker registered whith scope: ", registration)
        })
        .catch(error => {
            console.log("Service Workers regstration failed: ", error)
        });
    });
}

const ScopeSwitch = document.getElementById("Scope_check");
const DrumSwitch = document.getElementById("Drum_check");
const NerfImg = document.getElementById("Nerf_img");

ScopeSwitch.addEventListener("change", onScopeSwitchChange)
DrumSwitch.addEventListener("change", onDrumSwitchChange)

function onScopeSwitchChange(event)
{
    if (Drum_check.checked && Scope_check.checked) 
    {
        NerfImg.src = "InfinusWithScopeAndDrum.png";
    }
    else 
    {
        if (Scope_check.checked) 
        {
            NerfImg.src = "InfinusWithScope.png";
        }
        else 
        {
            if (Drum_check.checked)
            {
                NerfImg.src = "InfinusWithDrum.png";
            }
            else 
            {
                NerfImg.src = "Infinus.png"
            }
        }
    }
}
function onDrumSwitchChange(event)
{
    if (Drum_check.checked && Scope_check.checked) 
    {
        NerfImg.src = "InfinusWithScopeAndDrum.png";
    }
    else 
    {
        if (Drum_check.checked) 
        {
            NerfImg.src = "InfinusWithDrum.png";
        }
        else 
        {
            if (Scope_check.checked)
            {
                NerfImg.src = "InfinusWithScope.png";
            }
            else 
            {
                NerfImg.src = "Infinus.png"
            }
        }
    }
}
