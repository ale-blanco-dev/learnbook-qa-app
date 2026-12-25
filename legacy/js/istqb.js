document.getElementById('menuToggleBtn').addEventListener('click', function () {
    var titulosHeaders = document.querySelectorAll('#nav-doit #Titulos-headers');

    for (var i = 0; i < titulosHeaders.length; i++) {
        var displayValue = titulosHeaders[i].style.display;
        titulosHeaders[i].style.display = (displayValue === 'none' || displayValue === '') ? 'block' : 'none';
    }
    var header = document.querySelector('header');
    header.style.height = (header.style.height === '60px' || header.style.height === '') ? '460px' : '60px';
    var firstInfoDiv = document.querySelector('.info-div.form-first');
    if (firstInfoDiv) {
        firstInfoDiv.classList.toggle('menu-open');
    }
});

document.querySelectorAll('.form-header').forEach(title => {
    console.log("title", title);
    title.addEventListener('click', function () {
        console.log("click title");
        var infoDiv = this.closest('.info-div.form-first');
        var iconCaret = this.querySelector(".fa-solid.fa-caret-left");
        if (infoDiv) {
            infoDiv.classList.toggle('closed');
            if (iconCaret) {
                iconCaret.classList.toggle('fa-rotate-270');
                iconCaret.classList.toggle('fa-rotate-90');
            }
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const correctAnswers = {
        question1: "c",
        question2: ["a", "e"], 
        question3: "d",
        question4: "c",
        question5: "a",
        question6: ["c", "e"],
        question7: "d",
        question8: "c",
        question9: "d",
        question10: "c",
        question11: "d",
        question12: "b",
        question13: "b",
        question14: "d",
        question15: "c",
        question16: "c",
        question17: "a",
        question18: "d",
        question19: "d",
        question20: "b",
        question21: "a",
        question22: "c",
        question23: ["c", "d"],
        question24: "d",
        question25: "c",
        question26: "c",
        question27: "d",
        question28: "d",
        question29: ["a", "e"],
        question30: "c",
        question31: "b",
        question32: "d",
        question33: "a",
        question34: "d",
        question35: "c",
        question36: "d",
        question37: "a"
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