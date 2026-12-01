// ============================================================
// POLITIČKI KOMPAS SRBIJE
// script.js
// ============================================================

console.log("SCRIPT.JS JE UCITAN");


// ============================================================
// STANJE TESTA
// ============================================================

let currentQuestion = 0;
let activeQuestions = [];
let userAnswers = [];
let testLength = 0;
let questionPool = questions;
let currentElection = null;
let parties = [];

let economicPriority = 10;
let socialPriority = 10;
let foreignPriority = 10;
let globalPriority = 10;
let plannedVote = "";
let voteAfterTest = "";

// ============================================================
// DOM ELEMENTI
// ============================================================

const startScreen =
    document.getElementById("start-screen");

const quizScreen =
    document.getElementById("quiz-screen");

const priorityScreen =
    document.getElementById("priority-screen");
const priorityNext =
    document.getElementById("priority-next");
const resultScreen =
    document.getElementById("result-screen");

const analysisScreen =
    document.getElementById("analysis-screen");

const scaleScreen =
    document.getElementById("scale-screen");

const graphScreen =
    document.getElementById("graph-screen");

const euScreen =
    document.getElementById("eu-screen");

const euAnalysisScreen =
    document.getElementById("eu-analysis-screen");

const euGraphScreen =
    document.getElementById("eu-graph-screen");

const partyRatingsScreen =
    document.getElementById("party-ratings-screen");

const questionText =
    document.getElementById("question-text");

const progressText =
    document.getElementById("progress-text");

const progressBar =
    document.getElementById("progress-bar");

const resultsDiv =
    document.getElementById("results");

const answersButtons =
    document.querySelectorAll(".answer");

const backBtn =
    document.getElementById("back-btn");

const presidentialRatingsScreen = document.getElementById("presidential-ratings-screen");
const presidentialRatingsBtn = document.getElementById("presidential-ratings-btn");

// ============================================================
// POMOĆNE FUNKCIJE
// ============================================================

function hideAllScreens() {

    document
        .querySelectorAll(".card")
        .forEach(function(screen) {
            screen.classList.add("hidden");
        });

}


function showScreen(screen) {

    if (!screen) return;

    hideAllScreens();

    screen.classList.remove("hidden");

}


// ============================================================
// IZBOR TESTA
// ============================================================

const elections2023Coalitions =
    document.getElementById("elections-2023-coalitions");

if (elections2023Coalitions) {

    elections2023Coalitions.onclick = function() {

        console.log("IZBOR: IZBORI 2023 - KOALICIJE");

        currentElection = "2023-coalitions";

        parties = parties2023Coalitions;

        startTest();

    };

}


const elections2023Parties =
    document.getElementById("elections-2023-parties");

if (elections2023Parties) {

    elections2023Parties.onclick = function() {

        console.log("IZBOR: IZBORI 2023 - SVE STRANKE");

        currentElection = "2023-parties";

        parties = parties2023;

        startTest();

    };

}


const elections2026 =
    document.getElementById("elections-2026");

if (elections2026) {

    elections2026.onclick = function() {

        console.log("IZBOR: IZBORI 2026");

        currentElection = "2026";

        parties = parties2026;

        startTest();

    };

}
// ============================================================
// PREDSEDNIČKI IZBORI
// ============================================================

const electionsPresidential =
    document.getElementById("elections-presidential");

console.log("Predsedničko dugme:", electionsPresidential);
console.log("Predsednički kandidati:", presidentialCandidates);

if (electionsPresidential) {
    electionsPresidential.onclick = function() {

        console.log("KLIK NA PREDSEDNIČKE IZBORE");

        currentElection = "presidential";
        parties = presidentialCandidates;

        console.log("Broj kandidata:", parties.length);

        startTest();
    };
}

// ============================================================
// POKRETANJE TESTA
// ============================================================

function startTest() {

    console.log("POKREĆEM TEST");

    currentQuestion = 0;
    userAnswers = [];
    activeQuestions = [];

    // Odabir odgovarajućeg niza pitanja
    if (currentElection === "presidential") {
        questionPool = presidentialQuestions;
    } else {
        questionPool = questions;
    }

    if (!Array.isArray(questionPool)) {
        console.error("Greška: pitanja nisu niz.");
        alert("Greška pri učitavanju pitanja.");
        return;
    }

    for (let i = 0; i < questionPool.length; i++) {
        activeQuestions.push(i);
    }

    testLength = activeQuestions.length;

    console.log("Broj pitanja:", testLength);

    if (!parties || parties.length === 0) {
        console.error("Greška: nije učitana lista političkih opcija.");
        alert("Greška pri učitavanju političkih opcija.");
        return;
    }

    showScreen(quizScreen);
    showQuestion();
}

// ============================================================
// PRIKAZ PITANJA
// ============================================================

function showQuestion() {

    if (
        currentQuestion < 0 ||
        currentQuestion >= testLength
    ) {
        return;
    }


    const originalQuestion =
        activeQuestions[currentQuestion];


    questionText.textContent = questionPool[originalQuestion];


    progressText.textContent =
        "Pitanje " +
        (currentQuestion + 1) +
        " / " +
        testLength;


    const progress =
        (currentQuestion / testLength) * 100;


    progressBar.style.width =
        progress + "%";


    answersButtons.forEach(
        function(button, index) {

            button.style.background =
                "#edf2f4";

            button.style.color =
                "#222";


            button.onclick = function() {

                userAnswers[currentQuestion] =
                    5 - index;


                answersButtons.forEach(
                    function(otherButton) {

                        otherButton.style.background =
                            "#edf2f4";

                        otherButton.style.color =
                            "#222";

                    }
                );


                button.style.background =
                    "#2a9d8f";

                button.style.color =
                    "white";


                setTimeout(
                    function() {

                        if (
                            currentQuestion <
                            testLength - 1
                        ) {

                            currentQuestion++;

                            showQuestion();

                        } else {

                            showPriorityScreen();

                        }

                    },
                    150
                );

            };

        }
    );

}


// ============================================================
// PRIORITETI
// ============================================================

function showPriorityScreen() {
if (currentElection === "presidential") {
var prioritiesContainer =
    document.getElementById("priorities-container");

if (prioritiesContainer) {
    prioritiesContainer.style.display = "none";
}
    var votingChoice =
        document.getElementById("voting-choice");
// =====================================================
// SAKRIVANJE IDEOLOŠKIH PRIORITETA
// =====================================================

[
    "priority-economic",
    "priority-social",
    "priority-foreign",
    "priority-global"
].forEach(function(id) {

    var slider =
        document.getElementById(id);

    if (slider) {

        slider.style.display = "none";

        var label =
            document.querySelector(
                'label[for="' + id + '"]'
            );

        if (label) {
            label.style.display = "none";
        }

    }

});
    if (votingChoice) {

        votingChoice.innerHTML = "";

        var voteTitle =
            document.createElement("h3");

        voteTitle.textContent =
            "Za koga planirate da glasate na predstojećim predsedničkim izborima?";

        votingChoice.appendChild(voteTitle);


        // ==========================================
        // PREDSEDNIČKI KANDIDATI
        // ==========================================

        presidentialCandidates.forEach(function(candidate) {

            var label =
                document.createElement("label");

            label.style.display = "block";
            label.style.marginBottom = "8px";

            var radio =
                document.createElement("input");

            radio.type = "radio";
            radio.name = "planned-vote";
            radio.value = candidate.name;

            radio.onchange = function() {

                plannedVote = this.value;

            };

            label.appendChild(radio);

            label.appendChild(
                document.createTextNode(
                    " " + candidate.name
                )
            );

            votingChoice.appendChild(label);

        });


        // ==========================================
        // BOJKOT
        // ==========================================

        var boycottLabel =
            document.createElement("label");

        boycottLabel.style.display = "block";
        boycottLabel.style.marginBottom = "8px";

        var boycottRadio =
            document.createElement("input");

        boycottRadio.type = "radio";
        boycottRadio.name = "planned-vote";
        boycottRadio.value = "Bojkot izbora";

        boycottRadio.onchange = function() {

            plannedVote = this.value;

        };

        boycottLabel.appendChild(boycottRadio);

        boycottLabel.appendChild(
            document.createTextNode(
                " Bojkot izbora"
            )
        );

        votingChoice.appendChild(boycottLabel);


        
    }

    showScreen(priorityScreen);

    return;

}
    var prioritiesContainer =
    document.getElementById("priorities-container");

if (prioritiesContainer) {
    prioritiesContainer.style.display = "";
}
    var votingChoice =
        document.getElementById("voting-choice");


    if (votingChoice) {

        votingChoice.innerHTML = "";


        // =====================================================
        // PITANJE 1 — ZA KOGA PLANIRATE DA GLASATE?
        // =====================================================

        if (currentElection === "2026") {

            var voteTitle =
                document.createElement("h3");

            voteTitle.textContent =
                "Za koga planirate da glasate?";

            votingChoice.appendChild(
                voteTitle
            );


            parties2026.forEach(function(party) {

                var label =
                    document.createElement("label");

                label.style.display =
                    "block";

                label.style.marginBottom =
                    "8px";


                var radio =
                    document.createElement("input");

                radio.type =
                    "radio";

                radio.name =
                    "planned-vote";

                radio.value =
                    party.name;


                radio.onchange =
                    function() {

                        plannedVote =
                            this.value;

                    };


                label.appendChild(
                    radio
                );


                label.appendChild(
                    document.createTextNode(
                        " " + party.name
                    )
                );


                votingChoice.appendChild(
                    label
                );

            });


            // =================================================
            // PITANJE 2 — ŠTA ĆETE URADITI POSLE TESTA?
            // =================================================

            var followUpTitle =
                document.createElement("h3");
console.log("STIGAO DO DRUGOG PITANJA");
            followUpTitle.style.marginTop =
                "25px";

            followUpTitle.textContent =
                "Da li ćete glasati za opciju koju ste prvobitno izabrali ili za opciju sa kojom imate najveću podudarnost na testu?";

            votingChoice.appendChild(
                followUpTitle
            );


            // ---------------------------------------------
            // OPCIJA 1
            // ---------------------------------------------

            var plannedLabel =
                document.createElement("label");

            plannedLabel.style.display =
                "block";

            plannedLabel.style.marginBottom =
                "8px";


            var plannedRadio =
                document.createElement("input");

            plannedRadio.type =
                "radio";

            plannedRadio.name =
                "vote-after-test";

            plannedRadio.value =
                "prvobitni-izbor";


            plannedRadio.onchange =
                function() {

                    voteAfterTest =
                        this.value;

                    console.log(
                        "GLAS POSLE TESTA:",
                        voteAfterTest
                    );

                };


            plannedLabel.appendChild(
                plannedRadio
            );


            plannedLabel.appendChild(
                document.createTextNode(
                    " Glasaću za opciju koju sam prvobitno izabrao/la"
                )
            );


            votingChoice.appendChild(
                plannedLabel
            );


            // ---------------------------------------------
            // OPCIJA 2
            // ---------------------------------------------

            var resultLabel =
                document.createElement("label");

            resultLabel.style.display =
                "block";

            resultLabel.style.marginBottom =
                "8px";


            var resultRadio =
                document.createElement("input");

            resultRadio.type =
                "radio";

            resultRadio.name =
                "vote-after-test";

            resultRadio.value =
                "najvece-podudaranje";


            resultRadio.onchange =
                function() {

                    voteAfterTest =
                        this.value;

                    console.log(
                        "GLAS POSLE TESTA:",
                        voteAfterTest
                    );

                };


            resultLabel.appendChild(
                resultRadio
            );


            resultLabel.appendChild(
                document.createTextNode(
                    " Glasaću za opciju sa kojom imam najveću podudarnost na testu"
                )
            );


            votingChoice.appendChild(
                resultLabel
            );

        }

    }


    showScreen(
        priorityScreen
    );

}

if (priorityNext) {

    priorityNext.onclick = function() {
if (currentElection === "presidential") {

    if (!plannedVote) {

        alert(
            "Molimo izaberite za koga planirate da glasate."
        );

        return;

    }

    showResults();

    return;

}
        if (
            currentElection === "2026" &&
            !plannedVote
        ) {
            alert(
                "Molimo izaberite za koga planirate da glasate."
            );
            return;
        }

        if (
            currentElection === "2026" &&
            !voteAfterTest
        ) {
            alert(
                "Molimo odgovorite šta ćete uraditi nakon testa."
            );
            return;
        }

        economicPriority =
            Number(
                document.getElementById(
                    "priority-economic"
                ).value
            );

        socialPriority =
            Number(
                document.getElementById(
                    "priority-social"
                ).value
            );

        foreignPriority =
            Number(
                document.getElementById(
                    "priority-foreign"
                ).value
            );

        globalPriority =
            Number(
                document.getElementById(
                    "priority-global"
                ).value
            );

        console.log(
            "PRIORITETI:",
            economicPriority,
            socialPriority,
            foreignPriority,
            globalPriority
        );

        console.log(
            "PLANIRANI GLAS:",
            plannedVote
        );

        console.log(
            "GLAS POSLE TESTA:",
            voteAfterTest
        );

        showResults();
    };

}

// ============================================================
// NAZAD
// ============================================================

if (backBtn) {

    backBtn.onclick = function() {

        if (currentQuestion > 0) {

            currentQuestion--;

            showQuestion();

        }

    };

}


// ============================================================
// OSNOVNO RAČUNANJE PODUDARNOSTI
// ============================================================

function calculateScore(party) {

    let totalDifference = 0;

    let count = 0;


    for (
        let i = 0;
        i < activeQuestions.length;
        i++
    ) {

        const questionIndex =
            activeQuestions[i];

        const userAnswer =
            Number(userAnswers[i]);

        const partyAnswer =
            Number(
                party.answers[questionIndex]
            );


        if (
            Number.isNaN(userAnswer) ||
            Number.isNaN(partyAnswer)
        ) {
            continue;
        }


        totalDifference +=
            Math.abs(
                userAnswer -
                partyAnswer
            );

        count++;

    }


    if (count === 0) {

        return 0;

    }


    const maxDifference =
        count * 4;


    const score =
        (
            (maxDifference - totalDifference)
            * 100
        )
        / maxDifference;


    return Number(
        score.toFixed(2)
    );

}


// ============================================================
// TEŽINSKI REZULTAT
// ============================================================

function calculateWeightedScore(party) {

    const economic =
        calculateCategoryScore(
            party,
            economicQuestions
        );

    const social =
        calculateCategoryScore(
            party,
            socialQuestions
        );

    const foreign =
        calculateCategoryScore(
            party,
            foreignQuestions
        );

    const global =
        calculateCategoryScore(
            party,
            globalQuestions
        );


    const economicWeight =
        Number(economicPriority) || 0;

    const socialWeight =
        Number(socialPriority) || 0;

    const foreignWeight =
        (Number(foreignPriority) || 0) / 2;

    const globalWeight =
        (Number(globalPriority) || 0) / 2;


    const totalWeight =
        economicWeight +
        socialWeight +
        foreignWeight +
        globalWeight;


    if (totalWeight === 0) {

        return 0;

    }


    const score =
        (
            economic * economicWeight +
            social * socialWeight +
            foreign * foreignWeight +
            global * globalWeight
        )
        / totalWeight;


    return Number(
        score.toFixed(2)
    );

}


// ============================================================
// REZULTATI
// ============================================================

function showResults() {

    console.log("PRIKAZ REZULTATA");

    const results = [];

    // IZRAČUNAVANJE REZULTATA

    parties.forEach(function(party) {

        results.push({

            name: party.name,

            score:
                currentElection === "presidential"
                    ? calculateScore(party)
                    : calculateWeightedScore(party)

        });

    });


    // SORTIRANJE

    results.sort(function(a, b) {
        return b.score - a.score;
    });


    console.log("IZRAČUNATI REZULTATI:", results);


    // PRIKAZ EKRANA

    showScreen(resultScreen);


    // PORUKE ZA IZBORE 2023

    const messages =
        document.getElementById("election-messages");

    if (messages) {

        if (currentElection === "2023-coalitions") {
            messages.classList.remove("hidden");
        } else {
            messages.classList.add("hidden");
        }

    }


    // PROGRESS BAR

    if (progressBar) {
        progressBar.style.width = "100%";
    }


    // ČIŠĆENJE REZULTATA

    resultsDiv.innerHTML = "";

// DUGME ZA PREDSEDNIČKU DETALJNU ANALIZU

const presidentialAnalysisButton =
    document.getElementById("presidential-analysis-btn");

if (presidentialAnalysisButton) {

    if (currentElection === "presidential") {
        presidentialAnalysisButton.classList.remove("hidden");
    } else {
        presidentialAnalysisButton.classList.add("hidden");
    }

}
    const presidentialGraphButton =
    document.getElementById("presidential-graph-btn");

if (presidentialGraphButton) {

    if (currentElection === "presidential") {
        presidentialGraphButton.classList.remove("hidden");
    } else {
        presidentialGraphButton.classList.add("hidden");
    }

}
 // =============================================
    // POSEBAN PRIKAZ PREDSEDNIČKIH IZBORA
    // =============================================

    if (currentElection === "presidential") {

        results.forEach(function(result, index) {

            const div = document.createElement("div");

            div.className = "result-card";

            let recommendation = "";

            if (result.score > 70) {

                div.classList.add("recommended");
                recommendation = "Veoma velika podudarnost";

            } else if (result.score >= 50) {

                div.classList.add("moderate");
                recommendation = "Dobra podudarnost";

            } else {

                div.classList.add("not-recommended");
                recommendation = "Manja podudarnost";

            }

            div.innerHTML =

                "<h3>" +
                (index + 1) +
                ". " +
                result.name +
                "</h3>" +

                "<p>Podudarnost: " +
                result.score.toFixed(2) +
                "%" +
                "</p>" +

                "<p class=\"recommendation\">" +
                recommendation +
                "</p>";

            resultsDiv.appendChild(div);

        });

        // DUGME ZA DELJENJE

        const shareButton = document.createElement("button");

        shareButton.textContent = "Podeli rezultat";

        shareButton.className = "share-result-button";

        shareButton.onclick = function() {
            shareResults(results);
        };

        resultsDiv.appendChild(shareButton);

        console.log("PREDSEDNIČKI REZULTATI PRIKAZANI");
        sendResultsToGoogleSheet(results);
createResultNavigation();
        return;
    }


    // =============================================
    // POSTOJEĆI PRIKAZ PARLAMENTARNIH IZBORA
    // =============================================

    results.forEach(function(result, index) {

        const div = document.createElement("div");

        div.className = "result-card";

        let recommendation = "";

        if (result.score > 70) {

            div.classList.add("recommended");
            recommendation = "Veoma velika podudarnost";

        } else if (result.score >= 50) {

            div.classList.add("moderate");
            recommendation = "Dobra podudarnost";

        } else {

            div.classList.add("not-recommended");
            recommendation = "Manja podudarnost";

        }

        div.innerHTML =

            "<h3>" +
            (index + 1) +
            ". " +
            result.name +
            "</h3>" +

            "<p>" +
            "Podudarnost: " +
            result.score.toFixed(2) +
            "%" +
            "</p>" +

            "<p class=\"recommendation\">" +
            recommendation +
            "</p>";

        resultsDiv.appendChild(div);

    });


    console.log(
        "STRANKE PRIKAZANE:",
        resultsDiv.children.length
    );


    // NAVIGACIJA

    createResultNavigation();


    // DUGME ZA DELJENJE

    const shareButton = document.createElement("button");

    shareButton.textContent = "Podeli rezultat";

    shareButton.className = "share-result-button";

    shareButton.onclick = function() {
        shareResults(results);
    };

    resultsDiv.appendChild(shareButton);


    // GOOGLE SHEETS

    sendResultsToGoogleSheet(results);

}

// ============================================================
// SLANJE REZULTATA U GOOGLE SHEET
// ============================================================

const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbwzZpC-E2yf2NVNaq0-opshAmu3469Bf_1jhrTq8rRpUjl2Pwr2nelL6Go8VVVqRBs/exec";


function sendResultsToGoogleSheet(results) {

    try {

        // Ideološka pozicija ispitanika
        const ideology =
            calculateUserIdeology();


        // Podaci koji se šalju Google Sheet-u
        const data = {

            izbori:
                currentElection,

            odgovori:
                userAnswers,

            ekonomija:
                ideology.economic,

            drustveneVrednosti:
                ideology.social,

            spoljnaPolitika:
                ideology.foreign,

            globalizam:
                ideology.global,

    plannedVote:
        plannedVote,
            voteAfterTest:
    voteAfterTest,
            rezultati:
                results.map(
                    function(result) {

                        return {
                            name: result.name,
                            score: result.score
                        };

                    }
                )

        };


        console.log(
            "ŠALJEM PODATKE U GOOGLE SHEET:",
            data
        );


        fetch(
            GOOGLE_SHEET_URL,
            {
                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type":
                        "text/plain;charset=utf-8"
                },

                body:
                    JSON.stringify(data)
            }
        )
        .then(
            function() {

                console.log(
                    "Podaci su poslati Google Sheet-u."
                );

            }
        )
        .catch(
            function(error) {

                console.error(
                    "Greška pri slanju podataka:",
                    error
                );

            }
        );


    } catch (error) {

        console.error(
            "Greška u sendResultsToGoogleSheet:",
            error
        );

    }

}

// ============================================================
// PONOVI TEST
// ============================================================

function restartTest() {

    console.log("PONOVO POKRETANJE TESTA");


    currentQuestion = 0;

    activeQuestions = [];

    userAnswers = [];

    testLength = questions.length;

    currentElection = null;

    parties = [];


    if (resultsDiv) {

        resultsDiv.innerHTML = "";

    }


    hideAllScreens();

    startScreen.classList.remove(
        "hidden"
    );

}


// ============================================================
// NAVIGACIJA REZULTATA
// ============================================================

const resultPages = [

    {
        id: "result-screen",
        title: "Rezultati"
    },

    {
        id: "analysis-screen",
        title: "Detaljna analiza"
    },

    {
        id: "scale-screen",
        title: "Ideološka skala"
    },

    {
        id: "graph-screen",
        title: "Grafički prikaz"
    },

    {
        id: "eu-screen",
        title: "Evropske grupacije"
    },

    {
        id: "eu-analysis-screen",
        title: "Detaljna analiza EU grupacija"
    },

    {
        id: "eu-graph-screen",
        title: "Grafički prikaz EU grupacija"
    }

];


function createResultNavigation() {

    // PREDSEDNIČKI IZBORI
    if (currentElection === "presidential") {

        // Uklanjamo sva prethodno napravljena navigaciona dugmad
        document.querySelectorAll(".result-navigation").forEach(function(nav) {
            nav.remove();
        });

        const resultScreen = document.getElementById("result-screen");

        if (!resultScreen) return;

        // Pravljenje navigacije samo za ponavljanje testa
        const navigation = document.createElement("div");
        navigation.className = "result-navigation";

        const restartButton = document.createElement("button");
        restartButton.textContent = "Ponovi test";

        restartButton.onclick = function() {
            restartTest();
        };

        navigation.appendChild(restartButton);
        resultScreen.appendChild(navigation);

        return;
    }


    // PARLAMENTARNI IZBORI – postojeća navigacija
    resultPages.forEach(function(page) {

        const screen = document.getElementById(page.id);
        if (!screen) return;

        let navigation = screen.querySelector(".result-navigation");

        if (!navigation) {
            navigation = document.createElement("div");
            navigation.className = "result-navigation";
            screen.appendChild(navigation);
        }

        navigation.innerHTML = "";

        resultPages.forEach(function(otherPage) {

            if (otherPage.id === page.id) return;

            const button = document.createElement("button");
            button.textContent = otherPage.title;

            button.onclick = function() {
                openResultPage(otherPage.id);
            };

            navigation.appendChild(button);
        });

        const restartButton = document.createElement("button");
        restartButton.textContent = "Ponovi test";

        restartButton.onclick = function() {
            restartTest();
        };

        navigation.appendChild(restartButton);
    });
}

function openResultPage(pageId) {

    hideAllScreens();


    const screen =
        document.getElementById(
            pageId
        );


    if (!screen) {

        console.error(
            "Nepostojeća stranica:",
            pageId
        );

        return;

    }


    screen.classList.remove(
        "hidden"
    );


    // SRPSKA DETALJNA ANALIZA

    if (
        pageId ===
        "analysis-screen"
    ) {

        if (
            typeof showAnalysis ===
            "function"
        ) {

            showAnalysis();

        }

    }


    // IDEOLOŠKA SKALA

    if (
        pageId ===
        "scale-screen"
    ) {

        if (
            typeof showIdeologyScale ===
            "function"
        ) {

            showIdeologyScale();

        }

    }


    // SRPSKI GRAFIK

    if (
        pageId ===
        "graph-screen"
    ) {

        if (
            typeof drawIdeologyChart ===
            "function"
        ) {

            drawIdeologyChart();

        }

        if (
            typeof createLegend2D ===
            "function"
        ) {

            createLegend2D();

        }

    }


    // EU GRUPACIJE

    if (
        pageId ===
        "eu-screen"
    ) {

        if (
            typeof showEuropeanGroups ===
            "function"
        ) {

            showEuropeanGroups();

        }

    }


    // EU DETALJNA ANALIZA

    if (
        pageId ===
        "eu-analysis-screen"
    ) {

        if (
            typeof showEUAnalysis ===
            "function"
        ) {

            showEUAnalysis();

        }

    }


    // EU GRAF

    if (
        pageId ===
        "eu-graph-screen"
    ) {

        if (
            typeof drawEUIdeologyChart ===
            "function"
        ) {

            drawEUIdeologyChart();

        }
if (typeof drawEUCharts === "function") {
    drawEUCharts();
}

    }
// PREDSEDNIČKI GRAFIKON

if (pageId === "presidential-graph-screen") {

    if (typeof drawPresidentialCharts === "function") {
        drawPresidentialCharts();
    }

}
}


// ============================================================
// OCENE STRANAKA
// ============================================================

const partyRatingsBtn =
    document.getElementById(
        "party-ratings-btn"
    );


const backStartFromRatingsBtn =
    document.getElementById(
        "back-start-from-ratings-btn"
    );


if (partyRatingsBtn) {

    partyRatingsBtn.onclick =
        function() {

            showScreen(
                partyRatingsScreen
            );

            showPartyRatings();

        };

}


if (backStartFromRatingsBtn) {

    backStartFromRatingsBtn.onclick =
        function() {

            showScreen(
                startScreen
            );

        };

}


function showPartyRatings() {

    const box =
        document.getElementById(
            "party-ratings-table"
        );


    if (!box) return;


    box.innerHTML = "";


    let html =

        '<div class="ratings-table-wrapper">' +

        '<table class="ratings-table">' +

        '<thead>' +

        '<tr>' +

        '<th>Pitanje</th>';


    parties2023.forEach(
        function(party) {

            html +=

                "<th>" +
                party.name.split(
                    " - "
                )[0] +
                "</th>";

        }
    );


    html +=

        "</tr>" +

        "</thead>" +

        "<tbody>";


    questions.forEach(
        function(
            question,
            questionIndex
        ) {

            html +=

                "<tr>" +

                "<td>" +
                (questionIndex + 1) +
                ". " +
                question +
                "</td>";


            parties2023.forEach(
                function(party) {

                    html +=

                        "<td>" +
                        party.answers[
                            questionIndex
                        ] +
                        "</td>";

                }
            );


            html +=
                "</tr>";

        }
    );


    html +=

        "</tbody>" +

        "</table>" +

        "</div>";


    box.innerHTML =
        html;

}


// ============================================================
// INICIJALIZACIJA
// ============================================================

createResultNavigation();


console.log(
    "Broj pitanja:",
    Array.isArray(questions)
        ? questions.length
        : "GREŠKA"
);

console.log(
    "Partije 2023:",
    Array.isArray(parties2023)
        ? parties2023.length
        : "GREŠKA"
);

console.log(
    "Koalicije 2023:",
    Array.isArray(parties2023Coalitions)
        ? parties2023Coalitions.length
        : "GREŠKA"
);

console.log(
    "SCRIPT.JS USPEŠNO ZAVRŠIO UČITAVANJE"
);
function showPresidentialRatings() {

    const container = document.getElementById(
        "presidential-ratings-table"
    );

    if (!container) return;

    let html = `
        <div style="overflow-x: auto;">
        <table class="ratings-table">
            <thead>
                <tr>
                    <th>Br.</th>
                    <th>Pitanje</th>
    `;

    presidentialCandidates.forEach(function(candidate) {
        html += `<th>${candidate.name}</th>`;
    });

    html += `
                </tr>
            </thead>
            <tbody>
    `;

    presidentialQuestions.forEach(function(question, index) {

        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${question}</td>
        `;

        presidentialCandidates.forEach(function(candidate) {

            const rating = candidate.answers[index];

            html += `
                <td>
                    ${rating !== undefined ? rating : "-"}
                </td>
            `;
        });

        html += `</tr>`;
    });

    html += `
            </tbody>
        </table>
        </div>
    `;

    container.innerHTML = html;
}
const presidentialRatingsButton =
    document.getElementById("presidential-ratings-btn");

const presidentialRatingsBackButton =
    document.getElementById("back-start-from-presidential-ratings-btn");


if (presidentialRatingsButton) {

    presidentialRatingsButton.addEventListener("click", function() {

        showScreen(
            document.getElementById("presidential-ratings-screen")
        );

        showPresidentialRatings();

    });

}


if (presidentialRatingsBackButton) {

    presidentialRatingsBackButton.addEventListener("click", function() {

        showScreen(
            document.getElementById("start-screen")
        );

    });

}
function showPresidentialAnalysis() {

    const categories = [
        {
            name: "Ovlašćenja predsednika",
            start: 0,
            end: 8,
            element: "presidential-powers-results"
        },
        {
            name: "Diplomatija",
            start: 8,
            end: 11,
            element: "presidential-diplomacy-results"
        },
        {
            name: "Društvene vrednosti",
            start: 11,
            end: 13,
            element: "presidential-social-results"
        },
        {
            name: "Ekonomija",
            start: 13,
            end: 15,
            element: "presidential-economic-results"
        }
    ];

    categories.forEach(function(category) {

        const container = document.getElementById(category.element);
        if (!container) return;

        let results = presidentialCandidates.map(function(candidate) {

            let total = 0;
            let count = 0;

            for (let i = category.start; i < category.end; i++) {

                if (
                    userAnswers[i] !== undefined &&
                    candidate.answers[i] !== undefined
                ) {

                    total +=
                        (1 - Math.abs(
                            userAnswers[i] - candidate.answers[i]
                        ) / 4) * 100;

                    count++;
                }
            }

            const score = count > 0 ? total / count : 0;

            return {
                name: candidate.name,
                score: score
            };

        });

        results.sort(function(a, b) {
            return b.score - a.score;
        });

        let html = "<ol>";

        results.forEach(function(result) {

            html += `
                <li>
                    <strong>${result.name}</strong>:
                    ${result.score.toFixed(2)}%
                </li>
            `;

        });

        html += "</ol>";

        container.innerHTML = html;

    });

}
const presidentialAnalysisButton =
    document.getElementById("presidential-analysis-btn");

const presidentialAnalysisBackButton =
    document.getElementById("back-from-presidential-analysis-btn");


if (presidentialAnalysisButton) {

    presidentialAnalysisButton.addEventListener("click", function() {

        showPresidentialAnalysis();

        showScreen(
            document.getElementById("presidential-analysis-screen")
        );

    });

}


if (presidentialAnalysisBackButton) {

    presidentialAnalysisBackButton.addEventListener("click", function() {

        showScreen(
            document.getElementById("result-screen")
        );

    });

}
// OTVARANJE PREDSEDNIČKOG GRAFIKONA

const presidentialGraphButton =
    document.getElementById("presidential-graph-btn");

const presidentialGraphBackButton =
    document.getElementById("back-from-presidential-graph-btn");


if (presidentialGraphButton) {

    presidentialGraphButton.addEventListener("click", function() {

        showScreen(
            document.getElementById("presidential-graph-screen")
        );

        if (typeof drawPresidentialCharts === "function") {
            drawPresidentialCharts();
        } else {
            console.error("Funkcija drawPresidentialCharts nije pronađena!");
        }

    });

}
