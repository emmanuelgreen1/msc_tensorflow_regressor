console.log("Hello world!, welcome to JS Review");
// Console simply means to print
alert("welcome to JS Review");
// Alert simply means to create pop up notifications
// To see the file on the browser, we need to create a html file using index.html
// variable Declaration
const firstName = "Afam";
const lastName = "Okonkwo"
const val = 34;
let isMale = true;
const fullName = firstName + " " + lastName;
console.log("My full name is "+fullName+" and I am "+val);

const arr =[
    "Afam0",
    34,
    true,
    null
]
console.log(arr);
console.log(arr[0]);
console.log(arr[2]);
//we can create different data types

const x = 42;
const explicit = String(x);
const implicit = x + "";
console.log("Explicit type: "+typeof(explicit));
console.log("implicit type: "+typeof(implicit))

// we can also compare two values using the comparison operator

const a = 42;
const b = 22;
console.log(a == b);
console.log(a <= b);
let test = (a === "42")
console.log(test);

const A = 42;
const B = 22;

let testA = (A <=42)
let testB = (B === "42")
console.log(testA && testB);
console.log(testA || testB);
console.log(!testA);


let age = 42;
let canDrive = age > 16? 'yes' : 'no';
console.log("Can I drive? "+canDrive)

let quartile = 25;
// Determine the quartile based on the value of 'quartile' variable
switch(quartile) {
    case 25:
        console.log("First quartile");
        break;
    case 50:
        console.log("Second quartile");
        break;
    case 75:
        console.log("3rd Quartile");
        break;
    default:
        console.log("You are in the 4th quartile")
}
// functions- by declaration

function addTwoNumbers(a, b) {
    return a + b;
}
// function by expression
const addtwoNumbers = function(a, b) {
    return a + b;
}
// call the function
console.log(addTwoNumbers(2,3));
console.log(addtwoNumbers(2,4));

const sum = (a, b) => a + B;
const log = (output) => console.log(output);
let result = sum(2,5) //gives 7
log("My sum function result is::"+result); //My sum fuction result is::7

/**
 * Get the car data, map to only the variables 
 * we are interested in
 * and clean any missing data
 */
async function loadData() { // async is for asynchronous code, 
// it allows us to use the await keyword inside the function
    const carsDataResponse = await fetch 
    ("https://storage.googleapis.com/tfjs-tutorials/carsData.json");
    const carsData = await carsDataResponse.json();
    const cleaned = carsData.map(car=>({
        mpg: car.Miles_per_Gallon,
        horsepower: car.Horsepower,
    }))
    .filter(car=> (car.mpg != null && car.horsepower != null));
    return cleaned;
}

async function run() {
    // load and plot the original input data we are going to train on
    const data = await loadData();
    const values = data.map(d=>({
        x: d.horsepower,
        y: d.mpg,
    }));
    // Scatter plot of horsepower vs MPG
    tfvis.render.scatterplot(
        {name: 'Scatter plot of Horsepower vs MPG'},
        {values},
        {
            xLabel: 'Horsepower',
            yLabel: 'MPG',
            height: 300
        }
    );
    // create the model
    //const model = createModel();
    //tfvis.show.modelSummary({name: 'Model Summary'}, model);
    const tensorData =  convertToTensor(data);
    const {inputs, labels} = tensorData;

    //Train the model
    //await trainModel(model, inputs, labels);
    //console.log('Done Training!!!');

    // Make some predictions using the model and compare them to the original data
    //testModel(model, data, tensorData);
     
    // Prepare the data and convert to appropriate 
    // format for barchart
    const barchartValues = data.map((d, i) =>({
        index: i,
        value: d.mpg,
    }));
    
    // Show a barchart of the MPG values
    tfvis.render.barchart(
        {name: 'Bar Chart of the MPG values'},
        barchartValues, {height: 300, width: 800, 
            fontSize:16,xLabel:"Index", yLabel:"MPG"}, 
            series=['mpg']
    )
    // Show a line chart of the MPG values
    tfvis.render.linechart(
        {name: 'Sample Line Chart'},
        {values,series: ['mpg']},
        {
            xLabel: 'Horsepower',
            yLabel: 'MPG',
            height: 1000,
            width: 800,
        }
    );
    // Prepare the data and convert to appropriate 
    // format for histogram
    const histData = data
    .map(d => d.horsepower);
    console.log("histData max=="+Math.max(...histData))
    console.log("histData min=="+Math.min(...histData))
    tfvis.render.histogram({name:"Histogram of the car's MPG"},
        histData,{
            maxBin:20,
            height:450,
            fontSize:16
        })
}

document.addEventListener('DOMContentLoaded', run);