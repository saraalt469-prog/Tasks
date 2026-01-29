const btn = document.getElementById("btn");

function changeText() {
  const items = document.getElementsByTagName("li");

  for (let i = 0; i < items.length; i++) {
    items[i].textContent = "Новый элемент";
  }
}

function color() {
  const k = document.getElementById("clickColor");
  k.style.background = "black";
}
