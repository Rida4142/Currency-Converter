baseURL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropdown=document.querySelectorAll(".dropdown select");
let btn=document.querySelector(".exchangeRate");
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
let msg=document.querySelector(".msg");


for(let select of dropdown){
    for(let curr in countryList){
        newOpt=document.createElement("option");
        newOpt.innerText=curr;
        newOpt.value=curr;
        if(select.name=="from" && curr==="USD"){
            newOpt.selected="selected";
        }
        else if(select.name=="to" && curr==="PKR"){
             newOpt.selected="selected";
        }
        select.append(newOpt);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
};

const updateFlag=(element)=>{
    let currCode=element.value;
    let contCode=countryList[currCode];
   let newSrc=`https://flagsapi.com/${contCode}/flat/64.png`;
   let img=element.parentElement.querySelector("img");
   img.src=newSrc;

}
btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amountVal=amount.value;
    if(amountVal=="" || amountVal<0){
        amountVal=1;
        amount.value="1";
    }
    // console.log(amountVal);
    // console.log(fromCurr.value,toCurr.value);
    const URL = `${baseURL}/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(URL);
   

    let data=await response.json();

    let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
   let finalAmount=amountVal * rate;
   msg.innerText=`${amountVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;

});