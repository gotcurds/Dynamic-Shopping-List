
let shoppingList = []; 

// DOM element references matching the required IDs
const shoppingListElement = document.getElementById('shopping-list');
const itemInput = document.getElementById('item-input');
const addButton = document.getElementById('add-btn');
const clearCompletedButton = document.getElementById('clear-completed');
const totalCountElement = document.getElementById('total-count');
const completedCountElement = document.getElementById('completed-count');
const remainingCountElement = document.getElementById('remaining-count');





function addItem() {
    const itemName = itemInput.value.trim();
    
    if (itemName === "") {
        console.log("Input is empty. Item not added.");
        return; 
    }

    const newItem = {
        id: Date.now(), // Unique ID for event delegation and deletion
        name: itemName,
        isComplete: false
    };

    shoppingList.push(newItem);
    itemInput.value = ''; // Clear the input field

    renderList(); // Update the screen
    saveList();   // Save the new state (BONUS: Local Storage)
}


function toggleComplete(itemId) {
    
    const item = shoppingList.find(i => i.id === itemId);

    if (item) {
        item.isComplete = !item.isComplete;
        renderList(); 
        saveList();   
    }
}


function deleteItem(itemId) {
    
    shoppingList = shoppingList.filter(i => i.id !== itemId);
    
    renderList(); 
    saveList();
}


function clearCompletedItems() {
    
    shoppingList = shoppingList.filter(item => !item.isComplete);
    
    renderList(); 
    saveList();   
}

function saveList() {
    localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
}


function loadList() {
    const storedList = localStorage.getItem('shoppingList');
    if (storedList) {
        shoppingList = JSON.parse(storedList);
    }
    renderList(); 
}

function renderStats() {
    const total = shoppingList.length;
    const completed = shoppingList.filter(i => i.isComplete).length;
    const remaining = total - completed;

    totalCountElement.textContent = total;
    completedCountElement.textContent = completed;
    remainingCountElement.textContent = remaining;
}

function renderList() {
    
    shoppingListElement.innerHTML = '';
    
    
    shoppingList.forEach(item => {
        
        const itemNameClass = item.isComplete ? 'completed-name line-through text-gray-500' : 'text-gray-900';
        const itemBgClass = item.isComplete ? 'bg-green-100 border-green-500' : 'bg-white border-blue-500 hover:bg-blue-50';

        const listItem = document.createElement('li');
        
        
        listItem.className = `${itemBgClass} transition duration-200 flex items-center justify-between p-3 mb-2 rounded-lg border-l-4 shadow-sm hover:shadow-md`;

        
        listItem.innerHTML = `
            <span 
                class="flex-grow text-lg cursor-pointer p-2 rounded transition duration-100 font-medium ${itemNameClass}" 
                onclick="toggleComplete(${item.id})"
            >
                ${item.name}
            </span>
            
            <!-- Delete button -->
            <button 
                class="ml-4 p-2 text-red-500 hover:text-red-700 transition duration-150"
                onclick="deleteItem(${item.id})"
            >
                <!-- SVG Trash Icon for deletion -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        `;

        shoppingListElement.appendChild(listItem);
    });

    // Update the statistics section
    renderStats();
}





addButton.addEventListener('click', addItem);
clearCompletedButton.addEventListener('click', clearCompletedItems);


itemInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addItem();
    }
});

s
window.onload = loadList;
