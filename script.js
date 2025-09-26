function calculate(){

    const totalAmount = document.getElementById("total-amount");
    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const yearsInput = document.getElementById("years");

    let principal = principalInput.value;
    let rate = rateInput.value / 100;
    let years = yearsInput.value;

    if (principal <= 0 || rate <= 0 || years <= 0) {
        window.alert("You have entered an Invalid Value.");
    } 
    else{
        const result = principal * Math.pow((1 + rate / 1), 1 * years);
        totalAmount.textContent = result.toLocaleString(undefined, {style : "currency", currency : "PKR"});
   }
}