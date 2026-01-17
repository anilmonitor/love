  const yestbn = document.querySelector(".yes");
      const nobtn = document.querySelector(".no");

      function ranNum() {
        return Math.floor(Math.random() * 270 + 250);
      }

      nobtn.addEventListener("mouseover", () => {
        nobtn.style.bottom = ranNum() + "px";
        nobtn.style.left = ranNum() + "px";
        nobtn.style.right = ranNum() + "px";
        nobtn.style.top = ranNum() + "px";
      });

      yestbn.addEventListener("click", () => {
        let cont = document.querySelector(".cont");
        let hiddenCont = document.querySelector(".hiddenCont");
        cont.style.display = "none";
        hiddenCont.style.display = "inline";
      });