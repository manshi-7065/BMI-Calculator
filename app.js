const height1 = document.querySelector("#height");
const weight2 = document.querySelector("#weight");
const button = document.querySelector('button');

button.addEventListener('click',function(event){
    const heightcm = parseFloat(height1.value);
    const weightkg = parseFloat(weight2.value);
    const BMIresult = BMI(heightcm,weightkg);
    alert(BMIresult); 
})

function BMI(height,weight){
    if(!height || !weight){
        console.log("Please enter a valid height or weight");
    }

    let heightm = height/100;
    let bmi = weight/(heightm * heightm);
    let category = "";

    if(bmi<18.5) {category= "Underweight";
    }
    else if(bmi<=18.5 && bmi>=24.9){ category = "Healthy Weight";
    }
    else if(bmi<=25.0 && bmi>=29.9) {category = "Overweight";
    }
    else { category = "Obese";
    }
    return `Your BMI is ${bmi.toFixed(2)} (${category})`;
}



