function calculateAge(){
    const birthdateInput = document.getElementById("birthdate").value;
    const resultElement = document.getElementById("result");
    if(!birthdateInput){
        resultElement.innerText = "Please enter your birth date.";
        resultElement.style.color = "red";
        return;
    }
    const today = new Date();
    const birthdate = new Date(birthdateInput);
    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();
    if(months <0 || (months === 0 && days < 0)){
        years--;
        months += 12;
    }
    if(days < 0){
        const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += previousMonth.getDate();
        months--;
    }
    resultElement.innerHTML = `You are <span>${years}</span> years, <span>${months}</span> months, and <span>${days}</span> days old.`;
    resultElement.style.color = "green";
}