const UserDetails=
document.getElementById("user details");
if(UserDetails){
    UserDetails.addEventListener("submit",function(event)
}
event.preventDefault();
const name=
document.getElementById("fullname").ariaValueMax;
const email=
document.getElementById("email").ariaValueMax;
const grade=
document.getElementById("grade").ariaValueMax;
const formMessage=
document.getElementById("formMessage");
formMessage.textContent=
"Thank you",+ name+ "Your information has been submitted successfully.";
formMessage.style.color=
"palegoldenrod";
console.log("User Details:");
console.log("Name"+name);
console.log("Email"+email);
console.log("Grade"+grade);
UserDetails.reset();


const Quiz=
document.getElementById("Quiz");
if(Quiz){
    Quiz.addEventListener("submit",function(event)
}
event.preventDefault();
let score=0;
const questions=
document.querySelectorAll(".quiz-question");
questions.forEach(function (question) {
    const correctAnswer=
    question.querySelector|("input[type='radio'];checked);
        if(selectedAnswer&&
            selectedAnswer.value===correctAnswer){
score++
            }
            
            
        
})
const totalQuestions= questions.length;
const percentage=(score/totalQuestions)*100;
const quizResult=
document.getElementById("quizResult");
quizResult.textContent=
"You scored" + score +"out of" +totalQuestions +"("+ percentage +"%).";
quizResult.style.color="palegoldenrod";
});
}
