const shoppingList = {
    items: [],
    budget: 100
};

function addItem(list, item) {
    return {
        ...list,
        items: [...list.items, item]
    };
}

function removeItem(list, itemName) {
    return {
        ...list,
        items: list.items.filter(i => i.name !== itemName)
    };
}

function calculateTotal(list) {
    return list.items.reduce((sum, i) => sum + i.price, 0);
}

function canAfford(list) {
    return calculateTotal(list) <= list.budget;
}
 //tu są testy
console.log("Oryginalna lista:", shoppingList);

let list1 = addItem(shoppingList, { name: "Chleb", price: 5 });
let list2 = addItem(list1, { name: "Mleko", price: 8 });
let list3 = addItem(list2, { name: "Ser", price: 15 });

console.log("Po dodaniu 3 przedmiotów:", list3);

let list4 = removeItem(list3, "Mleko");
console.log("Po usunięciu Mleko:", list4);

let total = calculateTotal(list4);
console.log("Suma cen:", total);

console.log("Czy mieści się w budżecie?", canAfford(list4));

console.log("Oryginalna lista nadal:", shoppingList);
