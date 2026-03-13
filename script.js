let btnEl = document.querySelector("#btn");

let dteEl = document.querySelector("#dte");

let resultEl = document.querySelector("#result");






function calculateAge(){
    let dteElValue = dteEl.value;
    if(dteElValue === ""){
        alert("Please Enter Your Date Of Birth-Day");
    }else{
        let Age = getAge(dteElValue);
        // console.log(Age);

        resultEl.innerHTML = `Your Age is <span id="element" >${Age}</span>`;
    }
}

function getAge(dteElValue){
    let currentDate = new Date();
    let birthDate = new Date(dteElValue);
    let Year = currentDate.getFullYear() - birthDate.getFullYear();
    

    let month = currentDate.getMonth() - birthDate.getMonth();
    

    if(month < 0 || (month === 0 && currentDate.getDate())){
        Year--;
    }
    return Year;
}


dteEl.addEventListener("click",()=>{
    dteEl.showPicker();
});
btnEl.addEventListener("click", calculateAge);