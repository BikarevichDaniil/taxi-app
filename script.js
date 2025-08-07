
const mainButton = document.querySelector('.main__button');
const addElementButton = document.querySelector('.add-element__btn')
const nonCashDiv = document.querySelector('.non-cash__input');
const nonCash = document.querySelector('.non-cash__output');

mainButton.addEventListener('click', CalculatmainResult);

addElementButton.addEventListener('click', addElement);


function CalculatmainResult(){
    mileageCalculat ();
    amountCalculat ();
    ownMoneyCalculat();
    hisMoneyCalculat ();
    nonCashCalculat ();
    gasAmountCalculat ();
    resultCalculat ();
    showBalance ();
}

function mileageCalculat () {
    const a = document.querySelector('.new__mileage').value;
    const b = document.querySelector('.old__mileage').value;
    const c = document.querySelector('.mileage__output').innerHTML = a - b;
    return c;
}

function amountCalculat () {
    const a = document.querySelector('.until-midnight__amount').value; 
    const b = document.querySelector('.initial__amout').value;
    const c = document.querySelector('.after-midnight__amount').value;
    const calculation = ((a - b) + +(c));
    const resultNum = document.querySelector('.result__amount').innerHTML = calculation.toFixed(1); 
    return resultNum;  
}

function ownMoneyCalculat () {
    const ownMoneyCalc = amountCalculat() * 0.35;
    document.querySelector('.my-money__result').innerHTML = ownMoneyCalc.toFixed(1);
}

function hisMoneyCalculat () {
    const hisMoneyCalc = amountCalculat() * 0.65;
    const allHisMoney = document.querySelector('.his-money__result').innerHTML = hisMoneyCalc.toFixed(1);
    return allHisMoney;
}
       
function nonCashCalculat () {
    const inputValue = document.querySelector('.non-cash__input').value;
    
    const nonCashResult = document.querySelector('.non-cash__output').innerHTML = result.toFixed(1);
    return nonCashResult;
}


function gasAmountCalculat () {
    const a = document.querySelector('.gas__amount').value;
    const gasResult = document.querySelector('.gas__result').innerHTML = a;
    return gasResult;
}

function resultCalculat () { 
    const finalMoney = hisMoneyCalculat() - nonCashCalculat() - gasAmountCalculat();
    console.log(finalMoney);
    document.querySelector('.residual__money-result').innerHTML = finalMoney.toFixed(1);
}

function showBalance () {
    const a = document.querySelector('.balance__input').value;
    document.querySelector('.balance__output').innerHTML = a;
}


function addElement () {
    const inputElement = `<input type="number" class="non-cash__input">+</input>`;
    nonCash.insertAdjacentHTML('beforebegin', inputElement);
    return nonCash;
}