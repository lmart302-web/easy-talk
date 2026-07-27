speechSynthesis.onvoiceschanged = () => {

    const voices = speechSynthesis.getVoices();

    voices.forEach(voice => {

        console.log(voice.name, voice.lang);

    });

};

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const text = card.dataset.text;

        const emoji = card.querySelector(".emoji").textContent;

        const label = card.querySelector(".text").textContent;


        const overlay = document.getElementById("overlay");

        document.getElementById("overlayEmoji").textContent = emoji;

        document.getElementById("overlayText").textContent = label;

        overlay.classList.add("show");

        // 이전 음성 종료
        speechSynthesis.cancel();

        // 음성 생성
        const utter = new SpeechSynthesisUtterance(text);

        const voices = speechSynthesis.getVoices();

        const koreanVoice = voices.find(
            voice => voice.name === "Google 한국의"
        );

        utter.voice = koreanVoice;

        utter.lang = "ko-KR";
        utter.rate = 0.9;
        utter.pitch = 1;
        utter.volume = 1;

        speechSynthesis.speak(utter);

        utter.onend = () => {

            overlay.classList.remove("show");

        };

        // 버튼 효과
        card.classList.add("active");

        setTimeout(() => {

            card.classList.remove("active");

        }, 250);

    });

});




