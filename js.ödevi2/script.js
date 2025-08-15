const list = document.getElementById("list");
const input = document.getElementById("task");
const addBtn = document.getElementById("liveToastBtn");

/* Toast gösterme */
/* Düzeltilen: Toast artık toast-container içine ekleniyor */
function showToast(message, type) {
  const toast = document.createElement("div");
  toast.className = type === "success" ? "toast-success" : "toast-error";
  toast.style.position = "relative"; // × butonu için
  toast.textContent = message;

  const closeBtn = document.createElement("button");
  closeBtn.className = "toast-close";
  closeBtn.innerHTML = "×";
  closeBtn.onclick = function () {
    toast.remove();
  };
  toast.appendChild(closeBtn);

  const toastContainer = document.querySelector(".toast-container"); // Düzeltilen
  toastContainer.appendChild(toast); // Düzeltilen

  setTimeout(() => {
    toast.remove();
  }, 2000);
}

/* Yeni görev ekleme */
function newElement() {
  const value = input.value.trim();
  if (!value) {
    showToast("Listeye boş ekleme yapamazsınız!", "error");
    return;
  }

  const li = document.createElement("li");
  li.textContent = value;

  const span = document.createElement("span");
  span.className = "close";
  span.textContent = "×";
  span.onclick = function () {
    this.parentElement.remove();
  };
  li.appendChild(span);

  li.onclick = function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
    }
  };

  list.appendChild(li);
  input.value = "";
  showToast("Listeye eklendi.", "success");
}

/* Buton ve enter tuşu ile ekleme */
addBtn.addEventListener("click", newElement);
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") newElement();
});

/* Mevcut listede kapatma butonları ve tik ekleme */
document.querySelectorAll("#list li").forEach((li) => {
  const span = document.createElement("span");
  span.className = "close";
  span.textContent = "×";
  span.onclick = function () {
    this.parentElement.remove();
  };
  li.appendChild(span);

  li.onclick = function (e) {
    if (e.target.tagName === "LI") li.classList.toggle("checked");
  };
});
