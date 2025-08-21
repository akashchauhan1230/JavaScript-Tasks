function add(){

    let items = document.getElementById('item');
    let text = document.getElementById('text');


if(  text.value == "")
    {
        window.alert("Please fill text field");
        return;
    }
    let newElement = document.createElement('ul');
    newElement.innerHTML = text.value +"<button >❌</button>";
    items.appendChild(newElement);
    text.value = "";
    newElement.addEventListener('click', ()=>{
        newElement.remove();
    });

}