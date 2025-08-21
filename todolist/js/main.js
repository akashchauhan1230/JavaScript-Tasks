function add(){

    let items = document.getElementById('item');
    let text = document.getElementById('text');


if(  text.value == "")
    {
        window.alert("Please fill text field");
        return;
    }
    let newElement = document.createElement('li');
    newElement.textContent = text.value + " ";
    let removeBtn = document.createElement('button');
    removeBtn.textContent = "❌";
    removeBtn.style.float = "right";
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        newElement.remove();
    });
    newElement.appendChild(removeBtn);
    items.appendChild(newElement);
    text.value = "";

}
