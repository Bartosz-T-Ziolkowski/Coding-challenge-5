// Coding Challenge 05

// Code goes here

// Step 1:

// Step 2:

let employees = [
    {
        name: "Raiden",
        hourlyRate: 20,
        hoursWorked: 45,
    },
    {
        name: "Roxas",
        hourlyRate: 12,
        hoursWorked: 25,
    },
    {
        name: "Luke",
        hourlyRate: 13,
        hoursWorked: 30,
    },
    {
       name: "Daryl",
        hourlyRate: 21,
        hoursWorked: 35,
    },
    {
        name: "Apollo",
        hourlyRate: 25,
        hoursWorked: 50,
    }
]

// Step 3:

function calculateBasePay(rate, hours) {
    if (hours <= 40) {
        return rate * hours;
    } else {
        return rate * 40;
    }
}

// Step 4

function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        return (hours - 40) * rate * 1.5;
    } else {
        return 0;
    }
}

// Step 5:

function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}

// Step 6: 

function processPayroll(employee) {
    let basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    let overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    let grossPay = basePay + overtimePay;
    let netPay = grossPay - calculateTaxes(grossPay);

    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay,
    };
}

// Step 7:

for (let emp of employees) {
    console.log(processPayroll(emp));
}