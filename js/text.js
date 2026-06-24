const spanEl = document.querySelector("main  h2 span");

const textArr = ['Web Publisher', 'Front-End Developer', 'Web UI Designer', 'UX Designer', 'Back-End Developer'];

let index=0;

let currentTxt=textArr[index].split("");


function writeTxt(){
    spanEl.textContent += currentTxt.shift();
    if(currentTxt.length !==0){
        setTimeout(writeTxt, Math.floor(Math.random()*100));
    }else{
        currentTxt=spanEl.textContent.split("");
        setTimeout(deleteTxt, 3000);
    }
}
writeTxt();

function deleteTxt(){
    currentTxt.pop();
    spanEl.textContent=currentTxt.join("");
    if(currentTxt.length !==0){
        setTimeout(deleteTxt, Math.floor(Math.random()*100));
    }else{
        index=(index+1)%textArr.length;
        currentTxt=textArr[index].split("");
        writeTxt();
    }
}



