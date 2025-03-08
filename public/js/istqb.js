document.addEventListener("DOMContentLoaded", function () {
    const correctAnswers = {
        question1: "JavaScript",
        question2: ["HTML", "CSS", "JavaScript"], 
        question3: ["Postman"]
    };

    document.querySelectorAll("input[type='radio'], input[type='checkbox']").forEach(input => {
        input.addEventListener("change", function () {
            const name = this.name;
            const selectedInputs = document.querySelectorAll(`input[name="${name}"]`);
            
            selectedInputs.forEach(input => input.parentElement.classList.remove("correct", "incorrect"));

            if (this.type === "radio") {
                if (this.value === correctAnswers[name]) {
                    this.parentElement.classList.add("correct");
                } else {
                    this.parentElement.classList.add("incorrect");
                }
            } else if (this.type === "checkbox") {
                const selectedValues = [...document.querySelectorAll(`input[name="${name}"]:checked`)]
                    .map(input => input.value);
                const isCorrect = correctAnswers[name].every(val => selectedValues.includes(val)) 
                    && selectedValues.length === correctAnswers[name].length;

                selectedInputs.forEach(input => {
                    if (correctAnswers[name].includes(input.value)) {
                        input.parentElement.classList.add("correct");
                    } else {
                        input.parentElement.classList.add("incorrect");
                    }
                });

                if (!isCorrect) {
                    selectedInputs.forEach(input => input.parentElement.classList.add("incorrect"));
                }
            }
        });
    });
});
