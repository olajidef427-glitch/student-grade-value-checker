function resultChecker(){
    // Get all input values in each subjects:
    let english = Number(document.getElementById('english').value);
    let maths = Number(document.getElementById('maths').value);
    let physics = Number(document.getElementById('physics').value);
    let chemistry = Number(document.getElementById('chemistry').value);
    let computer = Number(document.getElementById('computer').value);

     //To check if the value is empty
     if(
        document.getElementById('english').value === "" || 
        document.getElementById('maths').value === "" ||
        document.getElementById('physics').value === "" ||
        document.getElementById('chemistry').value === "" ||
        document.getElementById('computer').value === "" 
    ){
        alert("please enter a score");
        return;
    }

    //To check negative value
    if(
        document.getElementById('english').value<0 ||
        document.getElementById('math').value<0 ||
        document.getElementById('physics').value<0 ||
        document.getElementById('chemistry').value<0 ||
        document.getElementById('computer').value<0
    ){
        alert("Invalid score. Score must be 0 above");
    }

    // calculate the total score
    let totalScore = english + maths + physics + chemistry + computer;
    
    //Get the average score:
    let averageScore = totalScore / 5;

    //Determine the gradeValues based on the average score:


    if (averageScore >= 70){
        document.getElementById('gradeValue').textContent = 'A';
    }else if(averageScore >= 60){
        document.getElementById('gradeValue').textContent = 'B';
    }else if(averageScore >= 50){
        document.getElementById('gradeValue').textContent = 'C';
    }else if(averageScore >= 40){
        document.getElementById('gradeValue').textContent = 'D';
    }else if(averageScore >= 35){
        document.getElementById('gradeValue').textContent = 'E';
    }else{
        document.getElementById('gradeValue').textContent = 'F';
    }
    document.getElementById('total').textContent = totalScore;
    document.getElementById('average').textContent = averageScore;
}