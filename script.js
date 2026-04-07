// 1. Mission Start
let name = prompt("what is your name");
let age = prompt("how old are you");
let planet = prompt("what is yuor favorite planet");
age = Number(age);
alert(`welcome ${name}! at ${age}, you are ready to explore ${planet}!`);

// 2.Spaceship Setup
let supplies = ['Fuel Tank', 'Oxygen Cylinder', 'Food Pack', 'Space Suit'];
let missionPoints = 0;

let spaceship = {
    'Fuel Tank': { quantity: 3, status: 'full' },
    'Oxygen Cylinder': { quantity: 5, status: 'full' },
    'Food Pack': { quantity: 10, status: 'ready' },
    'Space Suit': { quantity: 2, status: 'ready' }
};

// 3. Mission Task (using a loop for 3 tasks)
for (let i = 1; i <= 3; i++) {
    let accept = prompt(`Mission Task #${i} is available! Accept? (yes/no)`).toLowerCase();
    
    if (accept === 'yes') {
        let choice = prompt(`Available: ${supplies.join(', ')}. What do you want to use?`);
        
        let foundItem = supplies.find(s => s.toLowerCase() === choice.toLowerCase());

        if (foundItem && spaceship[foundItem].quantity > 0) {
            spaceship[foundItem].quantity--;
            missionPoints += 20;
            alert(`Success! Used 1 ${foundItem}. Mission Points: ${missionPoints}`);
        } else {
            alert("Not enough supplies or item doesn't exist!");
        }
    }
}

// 4. Resource Refilled function
function refillSupply(itemName, amount) {
    let foundItem = supplies.find(s => s.toLowerCase() === itemName.toLowerCase());
    if (foundItem) {
        spaceship[foundItem].quantity += amount;
        alert(`Refilled ${amount} units of ${foundItem}.`);
    }
}

for (let r = 0; r < 2; r++) {
    let itemToRefill = prompt("Choose an item to refill (or type 'skip'):");
    if (itemToRefill && itemToRefill.toLowerCase() !== 'skip') {
        refillSupply(itemToRefill, 5);
    }
}

// 5. Mission Report
let finalReport = `Final Mission Report for ${name}:\n`;
for (let key in spaceship) {
    finalReport += `- ${key}: ${spaceship[key].quantity} units left\n`;
}
finalReport += `Total Points Earned: ${missionPoints}`;

alert(finalReport);
console.log(finalReport);