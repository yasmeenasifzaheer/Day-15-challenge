document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission

    // Get input values
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    const heightM = heightCm / 100;

    if(weight > 0 && heightM > 0){
        // Calculate BMI
        const bmi = weight / (heightM * heightM);
        let status = '';

        // Determine BMI category
        if(bmi < 18.5){
            status = 'Underweight';
        } else if(bmi >= 18.5 && bmi < 24.9){
            status = 'Normal weight';
        } else if(bmi >= 25 && bmi < 29.9){
            status = 'Overweight';
        } else {
            status = 'Obese';
        }

        // Display result
        document.getElementById('result').innerText = `Your BMI is ${bmi.toFixed(1)} (${status})`;
    } else {
        document.getElementById('result').innerText = 'Please enter valid values!';
    }
});
