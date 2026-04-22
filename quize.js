const question =[{
    'que' : 'which of the following is a markup language',
    'a' : 'HTML',
    'b' : 'CSS',
    'c'  :  'JAVASCRIPT',
    'd'  : 'PHP',
    'correct' : 'a'
},
{

    'que' : 'what year was javascript launched',
    'a' :  '1993',
    'b' :  '1995',
    'c'  : '1998',
    'd'  :'1999',
    'correct' : 'b'
},{

    'que' : 'which does css stand for?',
    'a' :  'Hyper text markup language',
    'b' :  'Cascading style sheet',
    'c'  :  'JAVASCRIPT',
    'd'  : 'Jason oriented language',
    'correct' : 'b'
}]

let index =1;
const Quesbox =document.getElementById("quesBox")
const optionInputs = document.querySelectorAll('.options')
const loadQuestion=()=> {
    const data = question[index]
    console.log(data)
    Quesbox.innerText =` ${index +1})) ${data.que}`;
    optionInputs[0].nextElementSibling.textContent=data.a;
    optionInputs[1].nextElementSibling.textContent=data.b;
    optionInputs[2].nextElementSibling.textContent=data.c;
    optionInputs[3].nextElementSibling.textContent=data.d;
}
const submitQuize=()=>{
    const data = question[index];
    const ans = getAnswer()
}

const getAnswer=()=>{
    optionInputs.forEach(
        (input)=>{
            if(input.checked){
                console.log("yes")
                return input.value;
            }
            else{
                console.log("no")
            }
        }
    )
}
loadQuestion(); 