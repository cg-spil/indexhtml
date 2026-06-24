const headerEl = document.querySelector("header");
window.addEventListener('scroll',function(){
    const browserScrollY= window.pageYOffset;
    if(browserScrollY>0){
        headerEl.classList.add("active");
    }else{
        headerEl.classList.remove("active");
    }
});