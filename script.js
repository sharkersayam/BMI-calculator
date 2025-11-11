function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);

    if (!height || !weight || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight!");
        return;
    }

    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    let status = "";

    if (bmi < 18.5) {
        status = "Underweight, খাও দাও মোটা হও পাগলা!!";
    } else if (bmi < 25) {
        status = "Normal Weight, পারফেক্ট!";
    } else if (bmi < 30) {
        status = "Overweight, খাওয়া কমাও, এক্সারসাইজ করো!";
    } else {
        status = "Obese, ডাক্তার দেখাও!";
    }

    document.getElementById('bmi').innerText = bmi;
    document.getElementById('status').innerText = status;
    document.getElementById('result').style.display = 'block';
}

function resetForm() {
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('result').style.display = 'none';
}