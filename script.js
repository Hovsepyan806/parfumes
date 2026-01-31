// langAll > Language Block;

const buttons = document.querySelectorAll('.language > button');

const arr = ['am', 'ru', 'en'];

// Erb Sexmenq Kochaknnerin;
buttons.forEach((element, index) => { 
    element.addEventListener('click', clickChangeURL);

    // Pahel Wernamasuml;
    function clickChangeURL(event) {
        let lang = event.target.name;
        location.href = window.location.pathname + '#' + lang;
        location.reload();
    }

    // Gorcarkel;
    function clickEnd() {
        let hash = window.location.hash.substr(1);

        if(!arr.includes(hash)) {// Default English;
            hash = 'en';
        }


        for(let bar in langAll) {
            const elem = document.querySelector('.lng-' + bar);
            
            if(elem) {
                elem.innerHTML = langAll[bar][hash];
            }
        }
    }
    clickEnd();
});

// element > Bolor Kochaknner,
// event   > Henc Ayn inchy ksexmes;
