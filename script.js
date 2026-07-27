const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const text = card.dataset.text;

        // 이전 음성 종료
        speechSynthesis.cancel();

        // 음성 생성
        const utter = new SpeechSynthesisUtterance(text);

        utter.lang = "ko-KR";
        utter.rate = 0.9;
        utter.pitch = 1;
        utter.volume = 1;

        speechSynthesis.speak(utter);

        // 버튼 효과
        card.classList.add("active");

        setTimeout(() => {

            card.classList.remove("active");

        }, 250);

    });

});




