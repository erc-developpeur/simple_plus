// Sélection des éléments
const inputBox = document.querySelector(".inputField input");
const addBtn = document.querySelector(".add-button");
const todoList = document.querySelector(".todoList");
const deleteAllBtn = document.querySelector(".clear-all");

// Activation du bouton d'ajout lors de la saisie
inputBox.onkeyup = () => {
    let userData = inputBox.value;
    if(userData.trim() != 0) {
        addBtn.classList.add("active");
    } else {
        addBtn.classList.remove("active");
    }
}

// Chargement des tâches au démarrage
document.addEventListener("DOMContentLoaded", () => {
    showTasks();
});

// Ajout d'une tâche avec la touche Entrée
inputBox.addEventListener("keypress", (e) => {
    if(e.key === "Enter" && inputBox.value.trim() != 0) {
        addTask();
    }
});

// Ajout d'une tâche avec le bouton
addBtn.onclick = () => {
    addTask();
}

// Fonction d'ajout de tâche
function addTask() {
    let userData = inputBox.value;
    if (userData.trim() === '') return;

    let getLocalStorage = localStorage.getItem("Todo List");
    let todoArray = getLocalStorage ? JSON.parse(getLocalStorage) : [];
    todoArray.unshift(userData);
    localStorage.setItem("Todo List", JSON.stringify(todoArray));
    
    // Créer et ajouter le nouvel élément
    const li = document.createElement('li');
    li.style.opacity = '0'; // Commencer invisible
    li.innerHTML = `${userData}
        <span class="icon" onclick="deleteTask(0)">
            <i class="fas fa-trash"></i>
        </span>`;
    
    // Ajouter au début de la liste
    todoList.insertBefore(li, todoList.firstChild);
    
    // Forcer le repaint puis ajouter l'animation
    requestAnimationFrame(() => {
        li.style.animation = 'slideIn 0.3s ease-out forwards';
    });
    
    // Mettre à jour le compteur et réinitialiser l'input
    updateCounter();
    inputBox.value = "";
    addBtn.classList.remove("active");
}