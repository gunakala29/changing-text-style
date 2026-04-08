var text=document.querySelector('#text')
var btn1=document.querySelector('#btn1')
var text1=document.querySelector('#text1')
var btn2=document.querySelector('#btn2')
btn1.addEventListener('click',() => {
    text.innerHTML="Something is better then nothing"
    text.style.background="pink"
    text.style.color="blue"

})
btn2.addEventListener('click',() =>{
    text1.textContent="Zero is better than copy"
    text1.style.background="lightgreen"
    text1.style.color="red"
})
