alert("JavaScript connected successfully!");
function startStroop(){
const instruction = document.getElementById("instruction");
const testContent = document.getElementById("test-content");

instruction.innerText= "Choose the COLOUR of the text, not the word you read.";

testContent.innerHTML = `
    <h2 style="color: blue;">RED</h2>
    <button onclick="checkStroop('blue')">Blue</button>
    <button onclick="checkStroop('red')">Red</button>
    <p id="stroop-result"></p>
   ` ;  
}

function checkStroop(answer){
    const result = document.getElementById("stroop-result");
    if(answer === "blue"){
        result.innerText = "Correct! You identified the text color.";
} else{
    result.innerText = "Incorrect. Try again.";
}
}

function startMemory(){
    const instruction = document.getElementById("instruction");
    const testContent = document.getElementById("test-content");

    const number = "5831";
    instruction.innerText = "Memorise the following number. Then enter it below.";

    testContent.innerHTML = `
        <h2>${number}</h2>
        <input type="text" id="memory-answer"
            placeholder= "Enter the number">
        <button onclick="checkMemory()">Submit</button>
        <p id="memory-result"></p>
       ` ;
      window.currentMemoryNumber = number;      
}
 function checkMemory() {
    const answer = document.getElementById("memory-answer").value;
    const result = document.getElementById("memory-result");

    if (answer === window.currentMemoryNumber) {
        result.innerText= "Correct! You remembered the number.";
    } else {
        result.innerText = "Incorrect. The correct number was " + window.currentMemoryNumber;
    }
 }
