//Alexandra KEDJU (ALcode03)

const membership = prompt("Enter membership type (basic or premium):").toLowerCase();
const trainer = prompt("Do you want personal trainer (yes or no):").toLowerCase();

let price = 0;
let trainerFee = 0;

// Validate membership type
if (membership !== "basic" && membership !== "premium") {

    
}else if (membership === "basic") {
    price = 20;
}else if (membership === "premium") {
    price = 35;
}

    // Nested conditional for personal trainer
    if (trainer === "yes") {
        if (membership === "basic") {
            trainerFee = 10;
        } else {
            // premium includes free trainer
            trainerFee = 0;
        }
    } else if ( trainer === "no") {
        trainerFee = 0;
    } else(membership !===  "basic" || "premium" ) {
    
    }

    // Calculate total cost
    const totalCost = price + trainerFee;

    
    alert("Invalid trainer option.");
    alert("Invalid option");
    alert("Total membership cost is: $" + totalCost + "USD.");