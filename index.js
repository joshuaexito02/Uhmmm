 const noBtn = document.getElementById("noBtn");
        const yesBtn = document.getElementById("yesBtn");
        const message = document.getElementById("message");

        function moveButton(){
            const x = Math.floor(Math.random() * 200) - 100;
            const y = Math.floor(Math.random() * 200) - 100;

            noBtn.style.transform = `translate(${x}px, ${y}px)`;
        }

        // Works for mouse + mobile touch
        noBtn.addEventListener("mouseover", moveButton);
        noBtn.addEventListener("touchstart", moveButton);

        yesBtn.addEventListener("click", () => {
            message.classList.add("show");
        });