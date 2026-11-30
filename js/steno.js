    const stenoBriefs = [
        ["the", "-T"],
        ["of", "F"],
        ["to", "TO"],
        ["in", "TPH"],
        ["a", "AEU"],
        ["is", "S-"],
        ["that", "THA"],
        ["with", "W"],
        ["be", "B"],
        ["by", "PWEU"],
        ["he", "E"],
        ["i", "EU"],
        ["this", "TH"],
        ["are", "R-"],
        ["which", "WEU"],
        ["have", "SR"],
        ["they", "THE"],
        ["you", "U"],
        ["you'd", "UD"],
        ["you'll", "UL"],
        ["you're", "UR"],
        ["you've", "UF"],
        ["were", "WR"],
        ["can", "K"],
        ["there", "THR"],
        ["been", "PWPB"],
        ["if", "TP"],
        ["would", "WO"],
        ["who", "WHO"],
        ["other", "OER"],
        ["what", "WHA"],
        ["only", "OEPBL"],
        ["do", "TKO"],
        ["new", "TPHU"],
        ["about", "PW"],
        ["two", "TWO"],
        ["any", "TPHEU"],
        ["could", "KO"],
        ["after", "AF"],
        ["said", "SAEUD"],
        ["very", "SRE"],
        ["many", "PHAEPB"],
        ["even", "AOEPB"],
        ["where", "W-R"],
        ["through", "THRU"],
        ["being", "-BG"],
        ["because", "PWAUS"],
        ["before", "PW-F"],
        ["upon", "POPB"],
        ["without", "WOUT"],
        ["another", "TPHOER"],
        ["against", "TKPWEPBS"],
        ["every", "EFR"],
        ["within", "W-PB"],
        ["example", "KP-PL"],
        ["others", "OERS"],
        ["therefore", "THR-FR"],
        ["having", "SR-G"],
        ["become", "PW-BG"],
        ["whether", "WHR"],
        ["somebody", "S-B"],
        ["somehow", "SPHOU"],
        ["someone", "SPH-PB"],
        ["someplace", "SPHRAEUS"],
        ["something", "S-G"],
        ["sometimes", "STAOEUPLS"],
        ["somewhere", "SWR or SW-R"],
        ["question", "KWE"],
        ["almost", "HR-PL"],
        ["interest", "T-R or TR"],
        ["ever", "-FR"],
        ["became", "PWAEUPL"],
        ["probably", "PROBL"],
        ["include", "KHRU"],
        ["includes", "KHRUS"],
        ["included", "KHRUD"],
        ["including", "KHRUG"],
        ["amount", "APLT"],
        ["receive", "SAOEF"],
        ["received", "SAOEFD"],
        ["describe", "SKREU"],
        ["described", "SKREUD"],
        ["anything", "TPHEUG"],
        ["continue", "T-PB"],
        ["continued", "T-PBD"],
        ["beginning", "TKPWEUPBG"],
        ["understand", "URPBD"],
        ["understanding", "URPBGD"],
        ["today", "TOED"],
        ["opinion", "P-PB"],
        ["becomes", "PW-BGS"],
        ["yes", "KWRE"],
        ["idea", "KWR-D"],
        ["ideas", "KWR-DZ"],
        ["actually", "TWAEUL"],
        ["move", "PHOF"],
        ["ask", "SK"],
        ["unless", "TPH-LS"],
        ["easy", "EZ"],
        ["otherwise", "O*ERZ"]
    ];

const stenoPunctuations = [
    [".", "TP-PL or P-P"],
    [",", "KW-BG"],
    ["'", "AE"],
    ["'", "A*E"],
    ["\"", "KW-GS"],
    ["\"", "KR-GS"],
    ["?", "H-F"],
    ["-", "H-PB"],
    [":", "STPH-FPLT"],
    [":", "KHR-PB"],
    [";", "SKWR*RBGS"],
    ["!", "SKHRAPL"],
    ["(", "PREPB"],
    [")", "PR*EPB"],
    ["--", "TK-RB"],
    ["...", "SKWR-RBGS"],
    ["/", "OEU"],
    ["$", "TK-PL"],
    ["&", "SP-PBD"],
    ["%", "PERS"],
    ["@", "KWRAT"],
    ["#", "HAERB"],
    ["+", "PHR*US"],
    ["=", "KWA*LS"],
    ["*", "STA*R"],
    ["[", "PWR-BGT"],
    ["]", "PWR*BGT"],
    ["{", "TPR-BGT"],
    ["}", "TPR*BGT"],
    ["_", "R*UPBD"],
    ["<", "AEPBGT"],
    [">", "A*EPBGT"],
    ["\\", "SPWHRAERB"],
    ["|", "PAO*EUP"],
    ["~", "T*LD"],
    ["`", "KH-FG"],
    ["^", "KR-RT"]
];

const pages = Object.freeze({
  shortForm: 0,
  punctuations: 1,
  target: 2,
  target2: 3
});

    progress = 10;
    current = 1;
    last = 1;
    gaveUp = 0;
    correct = 0;
    page = 0;
    targPrompt = 0;
    targCount = 0;
    targStartTime = 0;

    init();

    // w3schools function
    function setCookie(cname, cvalue, exdays) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays*24*60*60*1000));
        let expires = "expires="+ d.toUTCString();
        document.cookie = cname + "=" + String(cvalue) + ";" + expires + ";path=/";
    }
 
    // w3schools function
    function getCookie(cname) {
        let name = cname + "=";
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') {
                // append string to be outputted
                c = c.substring(1);
            }
            if (c.indexOf(name) == 0) {
                // return the cookie value
                return parseInt(c.substring(name.length, c.length));
            }
        }
        return 0;
    }

    function progressReset() {
        let cookieDelete = confirm("Are you sure you want to delete your progress");

        if (cookieDelete) {
            // clear cookies - progress
            setCookie("progressShort", 0, -1);
            setCookie("progressPunct", 0, -1);

            // clear word array
            for (let i = 0; i < 100; i++) {
                setCookie("word" + String(i), 0, -1);
            }

            // clear punc array
            for (let i = 0; i < 37; i++) {
                setCookie("punct" + String(i), 0, -1);
            }

            // alert user
            alert("Progress deleted");
        } else {
            alert("Action cancelled");
        }
    }

    function updateProgress(){
        progressBar = 0;
        if (page == pages.shortForm){
            for (let i = 0; i < progress; i++) {
                progressBar += getCookie("word" + String(i));
            }
            progressBar = progressBar * 100 / (100 * 3);
        } else if (page == pages.punctuations){
            for (let i = 0; i < progress; i++) {
                progressBar += getCookie("punct" + String(i));
            }
            progressBar = progressBar * 100 / (37 * 3);
        } 
        
        
        document.getElementById("progressBar").style.width = progressBar.toString(10) + "%";
    }

    function biasedCoin(p, cookieString) {
        value = getCookie(cookieString + String(current));
        // 1 means skip, 0 means keep
        return Math.random() < (p * value / 3) ? 1 : 0;
    }

    function setPage(select) {
        
        switch (select) {
            case 0:
                page = pages.shortForm;
                document.getElementById("typePrac").style.display = "block";
                document.getElementById("typeTarg").style.display = "none";
                document.getElementById("answer").innerHTML = "";
                document.getElementById("displayWord").innerHTML = stenoBriefs[current][0];
                familiarColor("word");
                progress = getCookie("progressShort");
                break;
            case 1:
                page = pages.punctuations;
                document.getElementById("typePrac").style.display = "block";
                document.getElementById("typeTarg").style.display = "none";
                document.getElementById("answer").innerHTML = "";
                document.getElementById("displayWord").innerHTML = stenoPunctuations[current][0];
                familiarColor("punct");
                progress = getCookie("progressPunct");
                break;
            case 2:
                page = pages.target;
                document.getElementById("typePrac").style.display = "none";
                document.getElementById("typeTarg").style.display = "flex";
                document.getElementById("typeTarg").scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
                break;
            case 3:
                page = pages.target2;
                break;
            default:
                page = 0;
        }
        textbox.textContent = "";
        updateProgress();
    }

    function familiarColor(cookieVal) {
        // color based on familiarity
        familiarity = getCookie(cookieVal + String(current));
        console.log("familiarity of new word is " + familiarity)
        switch (familiarity) {
            case 0:
                document.getElementById("displayWord").style.background = "#ff867d";
                break;
            case 1:
                document.getElementById("displayWord").style.background = "#ffcb7d";
                break;
            case 2:
                document.getElementById("displayWord").style.background = "#fff67d";
                break;
            case 3:
                document.getElementById("displayWord").style.background = "#99ff7d";
                break;
            default:
        }
    }

    function wrongWord() {
        if (gaveUp == 0) {
            textbox.textContent = "";
            if (page == pages.shortForm) document.getElementById("answer").innerHTML = stenoBriefs[current][1];
            else if (page == pages.punctuations) document.getElementById("answer").innerHTML = stenoPunctuations[current][1];
            value = getCookie("word" + String(current));
            console.log("current value is " + String(value));
            if (value <= 0) value = 0;
            else value--;

            console.log("updating " + stenoBriefs[current][0] + " to " + String(value));
            setCookie("word" + String(current), value, 365);
            
            gaveUp = 1;
        }
    }

    function createTarget() {
        document.getElementById("typeTarg").innerHTML = ""; // this line also deletes whatever is inside
        if (targCount <= 0) {
            console.log("hi!");
            d = new Date();
            timeTaken = (d.getTime() - targStartTime) / 1000;
            document.getElementById("typeTarg").innerHTML = "Current time taken is " + timeTaken + " seconds<br>Press any button to try again";
            targPrompt = 0; 
            return;
        }
        target = document.createElement("span");
        target.id = "currTarg"
        document.getElementById("typeTarg").appendChild(target);
        target.classList.add("target");
        target.style.display = "flex";
        divWidth = document.getElementById('typeTarg').offsetWidth;
        divHeight = document.getElementById('typeTarg').offsetHeight;
        divHeight = divHeight - (64);
        divWidth = divWidth - (64);
        target.style.top = String(32 + Math.floor(Math.random() * divHeight + 1)) + "px";
        target.style.left = String(32 + Math.floor(Math.random() * divWidth + 1)) + "px";
        target.onclick = createTarget; 
        targCount--;
        console.log(targCount);
    }

    /* function targDivClicked()  {
        if (page == pages.target && targPrompt == 0) {
            targCount = 10;
            console.log("reset!");
            d = new Date();
            targStartTime = d.getTime();
            createTarget();
            targPrompt = 1;
        }
    }
    */

    function init() {
        console.log("Hello, World!");
        progress = getCookie("progressShort");
        setCookie("progressShort", progress, 365);
        setPage(0);
    }

    // event listeners
    document.addEventListener("keydown", (event) => {
        // no space scrolling
        if (event.key === " ") event.preventDefault(); 

        const textbox = document.getElementById("textbox");
        if (event.key.length === 1) {
            correct = 0; // correct = 1 will happen after the nextline
            textbox.textContent += event.key;
            if (gaveUp == 0 && correct == 0) {
                setTimeout(() => {
                    if (correct == 0) {
                        wrongWord();
                    }
                }, 100);
            }
        }
        if (event.key === "Backspace") {
            textbox.textContent = textbox.textContent.slice(0, -1);
        }

        // correct answer is typed
        if ((page == pages.shortForm) && 
            (textbox.textContent.trimStart().toLowerCase() === stenoBriefs[current][0]))  {
            // flush the textbox that user typed
            textbox.textContent = "";
            correct = 1;
            // update the value - read modify write
            if (gaveUp == 0) {
                value = getCookie("word" + String(current));
                if (value >= 3) value = 3;
                else value++;
                setCookie("word" + String(current), value, 365);
            }
            gaveUp = 0;
            // get a new random value
            last = current;
            while((last == current && progress != 0) || biasedCoin(0.7, "word")) {
                current = Math.floor(Math.random() * (progress + 1));
            }
            // display the new word
            document.getElementById("answer").innerHTML = "";
            document.getElementById("displayWord").innerHTML = stenoBriefs[current][0];

            // color based on familiarity
            familiarColor("word");

            pass = 1;
            // check if it passed
            for (let i = 0; i < progress; i++) {
                value = getCookie("word" + String(i));
                console.log("value of \"" + stenoBriefs[i][0] + "\" is " + value);
                if (value < 3) pass = 0;
            }

            if (pass == 1) {
                progress = getCookie("progressShort");
                if (progress < 100) progress++;
                else progress = 100;
                setCookie("progressShort", progress, 365);
            }
        }

        // correct answer is typed
        if ((page == pages.punctuations) && 
            (textbox.textContent === stenoPunctuations[current][0]))  {
            // flush the textbox that user typed
            textbox.textContent = "";
            correct = 1;
            // update the value - read modify write
            if (gaveUp == 0) {
                value = getCookie("punct" + String(current));
                if (value >= 3) value = 3;
                else value++;
                setCookie("punct" + String(current), value, 365);
            }
            gaveUp = 0;
            // get a new random value
            last = current;
            while(last == current && progress != 0) {
                current = Math.floor(Math.random() * (progress + 1));
            }
            // display the new word
            document.getElementById("answer").innerHTML = "";
            document.getElementById("displayWord").innerHTML = stenoPunctuations[current][0];
            if (current == 2 || current == 4) {
                document.getElementById("displayWord").innerHTML += " (opening)";
            } else if (current == 3 || current == 5) {
                document.getElementById("displayWord").innerHTML += " (closing)";
            }
            // color based on familiarity
            familiarColor("punct");

            pass = 1;
            for (let i = 0; i < progress; i++) {
                value = getCookie("punct" + String(i));
                if (value < 3) pass = 0;
            }
            if (pass == 1) {
                progress = getCookie("progressPunct");
                if (progress < 37) progress++;
                else progress = 37;
                setCookie("progressPunct", progress, 365);
            }
        }


        if (page == pages.target && targPrompt == 0) {
            targCount = 10;
            d = new Date();
            targStartTime = d.getTime();
            createTarget();
            targPrompt = 1;
        }

        // if gave up
        if (event.key === "Enter")  {
            wrongWord();
        }

        // always update progress bar
        updateProgress()
    });