document.title = "javaScript exercise";


// 1. Haupt-Container erstellen und  ALLES zum Body hinzufügen
let div_container = document.createElement('div');
div_container.classList.add('main_div');
document.body.append(div_container)

// 1. Haupt-Container erstellen und zum Body hinzufügen (Div und Buttons)
let main_container = document.createElement('div');
main_container.classList.add('container_div');
document.body.append(main_container);



// 2. Bild erstellen
let new_img = document.createElement('img');
new_img.src = 'Assets/1.png';
new_img.classList.add('my_img');


// 3. Buttons erstellen
let previus_btn = document.createElement('button');
previus_btn.textContent = '⬅️ previus';
previus_btn.classList.add('previus_button');

let next_btn = document.createElement('button');
next_btn.textContent = 'Next ➡️';
next_btn.classList.add('next_button');

// 4. Buttons in ein eigenes Div (damit sie nebeneinander stehen)
let button_wrap = document.createElement('div');
button_wrap.classList.add('button_wrap_2')
button_wrap.append(previus_btn, next_btn);


// 5. ALLE Elemente in den main_container packen (Wichtig!)
main_container.append(new_img, button_wrap);
// 6. Alle Elemente sind im div_container
div_container.append(main_container)

// --- Logik ---
next_btn.addEventListener("click", goNext);
function goNext() {
    if (new_img.src.includes("Assets/1.png")) new_img.src = "Assets/2.png";
    else if (new_img.src.includes("Assets/2.png")) new_img.src = "Assets/3.png";
    else new_img.src = "Assets/1.png";
}

previus_btn.addEventListener("click", goBack);
function goBack() {
    if (new_img.src.includes("Assets/3.png")) new_img.src = "Assets/2.png";
    else if (new_img.src.includes("Assets/2.png")) new_img.src = "Assets/1.png";
    else new_img.src = "Assets/3.png";
}
