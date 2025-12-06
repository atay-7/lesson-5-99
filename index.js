// условия\

// 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 

function check(a) {
    if (a === 5) {
        return "Равен";
    } else if (a < 5) {
        return "Small"
    } else if (a > 5) {
        return "Big"
    } else {
        return "Not a number"
    }
}

console.log(check(5));
console.log(check(3));
console.log(check(7));
console.log(check());

// if () {} else {}

function sumTwoNumbers(a, b) {
    if (a === b) {
        return a + b;
    } else {
        return "Не равен"
    }
}

console.log(sumTwoNumbers(5, 5));
console.log(sumTwoNumbers(483247874, 34273));

function checkEven(number) {
    if (number % 2 === 0) {
        return "Even number"
    } else {
        return "Odd number"
    }
}

console.log(checkEven(1));
console.log(checkEven(2));
console.log(checkEven(3));
console.log(checkEven(4));

function checknum(num) {
    if (num === 10) {
        return "Правильно"
    } else {
        return "Неправильно"
    }
}

console.log(checknum(5 + 5));
console.log(checknum(7 + 5));

function checkEven(number) {
    if (number % 2 === 0) {
        return "Чётное"
    } else {
        return "Odd number"
    }
}

console.log(checkEven(1));
console.log(checkEven(2));
console.log(checkEven(3));
console.log(checkEven(4));

function checkParol(Пароль) {
    if (Пароль === 1234) {
        return "Доступ разрешён"
    } else {
        return "Неверный пароль"
    }
}

console.log(checkParol(1234));
console.log(checkParol(1235));

function checkName(Name) {
    if (Name === "Admin") {
        return "Доступ разрешён"
    } else {
        return "Доступ ограничен"
    }
}

console.log(checkName("Admin"));
console.log(checkName("lox"));

function checknumber(Num) {
    if (Num === 0) {
        return "Равен"
    } else if (Num < 0) {
        return "Отрицательное"
    } else if (Num > 0) {
        return "Положительный"
    }
}

console.log(checknumber(3));
console.log(checknumber(-1));
console.log(checknumber(0));
