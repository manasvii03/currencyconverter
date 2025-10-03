async function fetchData() {
    try {
        const fromCurrency=document.getElementById("fromCurrency").value;
        const toCurrency=document.getElementById("toCurrency").value;
        const amount=document.getElementById("amount").value;
        const response=await fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_Re9XSGc06qHOk6hZ7KDaNwkNa8gI5b1uhofeSrKQ');
        if(!response.ok){
        throw new Error("Could not fetch data");
        }
        const data=await response.json();
        let convertedAmount=(amount/(data.data[fromCurrency].value))*(data.data[toCurrency].value);
        console.log(convertedAmount)
        document.querySelector('.output').innerHTML=`Converted Amount: ${convertedAmount.toFixed(5)}`;
        
        const response2=await fetch('https://v6.exchangerate-api.com/v6/052170d8bd7bc1063d912e0c/latest/USD');
        if(!response2.ok){
            throw new Error("Could not fetch data1");
        }
        const data2=await response2.json();
        //in order to find the profit that is made by converting thru an intermediate, i used to two different apis, one for starting currency to intermediate conversion and one for intermediate to ending currency.
        //the conversion value given in the first api for ZWL is completely different (not even closely related) from what is given in the second api. 

        let max=convertedAmount;
        let maxCode="none";
        let int, final;
        let i=0;
        for(let currency in data.data) { 
            console.log(currency);
            int=(amount/(data.data[fromCurrency].value))*(data.data[currency].value);
            final = (int / data2.conversion_rates[currency]) * data2.conversion_rates[toCurrency];
            if(final>max){
                max=final;
                maxCode=currency;
            }
        }
        let profit=max-convertedAmount;
        document.querySelector('.output2').innerHTML=`Maximum profit is made by converting <strong>${fromCurrency}</strong> to <strong>${toCurrency}</strong> through <strong>${maxCode}</strong>`;
        document.querySelector('.profit').innerHTML=`<strong>Profit: ${(profit).toFixed(5)}</strong>`;
    }
    catch(error) {
        console.error(error)
    }
}


async function dropDown(whichCurrency){
    try{
        const r=await fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_Re9XSGc06qHOk6hZ7KDaNwkNa8gI5b1uhofeSrKQ');
        if(!r.ok){
            throw new Error('Could not display codes');
        }
        const d=await r.json();
        let container;
        if(whichCurrency=="fromCurrency"){
            container=document.getElementById('selectContainer1');
        }
        else {
            container=document.getElementById('selectContainer2');
        }

        let selectElement=document.createElement('select');

        //i am creating a placeholderOption so that the first currency code in the list is not selected by default
        let placeholderOption=document.createElement('option');
        placeholderOption.value="";
        placeholderOption.textContent="Select currency code";
        selectElement.appendChild(placeholderOption);

        for(let c in d.data){
            let option=document.createElement('option');
            option.value=c;
            option.textContent=c;
            selectElement.appendChild(option);
        }

        container.appendChild(selectElement);
        if(whichCurrency=="fromCurrency"){
            selectElement.id="starting-currency";
        }
        else{
            selectElement.id="ending-currency";
        }
        code=document.getElementById("starting-currency").value;
 
        selectElement.addEventListener('change', function () {
            code = selectElement.value;
            document.getElementById(whichCurrency).value=code;
        });
    }
    catch(error){
        console.error(error);
    }
}


dropDown("fromCurrency");
dropDown("toCurrency");

