const button = document.getElementById("addButton")
const template = document.querySelector('template')

button.addEventListener('click', () => {
    event.preventDefault()
    const clone = template.content.cloneNode(true);
    clone.querySelector('h2').textContent = document.getElementById("input").textContent;
    clone.querySelector('p').textContent = document.getElementById("inhoud").textContent;
    

})