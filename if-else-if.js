let billAmount = 250; // Try changing this number to test different discounts

if (billAmount >= 500) {
    console.log("Wow! You get a 20% discount.");
} else if (billAmount >= 200) {
    console.log("Great! You get a 10% discount.");
} else if (billAmount >= 100) {
    console.log("Nice! You get a 5% discount.");
} else {
    console.log("No discount for bills under 100.");
}