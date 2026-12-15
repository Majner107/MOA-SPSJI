window.onload = function() { 
    
    const currentWeapon = sessionStorage.getItem('selectedWeapon') || "Bolter";

    document.querySelector(`input[name="weapon"][value="${currentWeapon}"]`).checked = true;

    const currentChapter = sessionStorage.getItem('selectedChapter') || "DarkAngels";
    document.querySelector(`input[name="chapter"][value="${currentChapter}"]`).checked = true;

    
    const inputs = document.querySelectorAll('input[type="radio"]');

    inputs.forEach(input => {
        input.addEventListener('change', () => {


            const selectedChapter = document.querySelector('input[name="chapter"]:checked').value;
            sessionStorage.setItem('selectedChapter', selectedChapter);

            const selectedWeapon = document.querySelector('input[name="weapon"]:checked').value;
            sessionStorage.setItem('selectedWeapon', selectedWeapon);
        });
    });
};