document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    let array = []

    async function lerTxt() {
        let fetcher = await fetch("www/js/items.txt").then(p => p.text()).then(p => p.split(','))

        array = fetcher
        console.log(array[0])
        dezCoisas();
        texto.innerText = dezcoisas[0];
    }
    lerTxt();

    let btns = [];
    for (let i = 1; i <= 10; i++) {
        btns.push(document.getElementById(i.toString()))
    }

    let texto = document.getElementById("texto");

    let dezcoisas = [];
    let index = 0;

    function dezCoisas(){
        for (let i = 0; i < 10; i++) {
            let rnd = Math.floor(Math.random() * array.length);
            dezcoisas.push(array[rnd]);
            array.splice(rnd, 1); 
        }
    }

    btns.forEach((btn) => {
        btn.addEventListener("click", function() {
            btn.value = btn.value + " " + dezcoisas[index];
            btn.disabled = true;

            if (index < 9) {
                index++;
                texto.innerText = dezcoisas[index];
            } else {
                texto.innerText = "Feliz com teu ranking?";
            }
        });
    });

    document.getElementById("reset").addEventListener("click", () => {
        location.reload();
    });
}

