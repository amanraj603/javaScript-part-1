const accountId = 12345;
let accountEmail = "aman603raj@gmail.com";
var accountPassword = "12345";
accountCity = "Bangalore";
let accountState;

// accountId = 23456; // we cannot do this because it is a constant variable
accountEmail = "aman@rajgmail.com"; // we can do this because it is a variable defined using let
accountPassword = "67890"; // we can do this because it is a variable defined using var
accountCity = "New York"; // we can do this because it is a variable defined without any keyword

console.log(accountId);
console.log(accountEmail);
console.log(accountPassword);
console.log(accountCity);
console.log(accountState); // undefined because we have not assigned any value to it yet

console.table({ accountId, accountEmail, accountPassword, accountCity, accountState });