const $welcomeScreen = document.querySelector(".welcome-screen")
const $startIntro = document.querySelector(".start-intro")
const $startGameButton = document.querySelector(".start-quiz")
const $questionsContainer = document.querySelector(".questions-container")
const $answerFeedback = document.querySelector(".feedback")
const $answersContainer = document.querySelector(".answers-container")
const $questionText = document.querySelector(".question")
const $nextQuestionButton = document.querySelector(".next-question")
const clickSound = new Audio("click.mp3")
const $pages = document.querySelectorAll(".intro-page")
const $nextIntro = document.querySelector(".next-intro")
const $startFromIntro = document.querySelector(".start-from-intro")
const $introContainer = document.querySelector(".intro-container")

if ($startIntro) {
    $startIntro.addEventListener("click", () => {
        $welcomeScreen.classList.add("hide")
        $introContainer.classList.remove("hide")
    })
}

if ($nextIntro) {
    $nextIntro.addEventListener("click", () => {
        $pages[currentPage].classList.add("hide")
        currentPage++
        $pages[currentPage].classList.remove("hide")
    })
}

if ($startFromIntro) {
    $startFromIntro.addEventListener("click", () => {
        $introContainer.classList.add("hide")
        $questionsContainer.classList.remove("hide") // 👈 ESSENCIAL
        startGame()
    })
}


$startGameButton.addEventListener("click", () => {
    clickSound.currentTime = 0
    clickSound.play()
    startGame()
})
$nextQuestionButton.addEventListener("click", () => {
    clickSound.currentTime = 0
    clickSound.play()

    currentQuestionIndex++
    displayNextQuestion()
})

let currentPage = 0
let currentQuestionIndex = 0
let totalCorrect = 0


function startGame() {
    $startGameButton.classList.add("hide")
    $questionsContainer.classList.remove("hide")
    $nextQuestionButton.classList.add("hide")

    currentQuestionIndex = 0
    totalCorrect = 0

    displayNextQuestion()
}

function displayNextQuestion() {
    resetState()

    if(questions.length === currentQuestionIndex) {
        return finishGame()
    }

    $questionText.textContent = questions[currentQuestionIndex].question
    questions[currentQuestionIndex].answers.forEach(answer =>{
        const newAnswer = document.createElement("button")
        newAnswer.classList.add("button", "answer")
        newAnswer.textContent = answer.text
        if (answer.correct) {
            newAnswer.dataset.correct = answer.correct
        }
        $answersContainer.appendChild(newAnswer)

        newAnswer.addEventListener("click", selectAnswer)
    })
}


function resetState() {
 while($answersContainer.firstChild) {
        $answersContainer.removeChild($answersContainer.firstChild)
    }

    $nextQuestionButton.classList.add("hide")
    $answerFeedback.innerText = ""
}


function selectAnswer(event) {
    const answerClicked = event.target

    clickSound.currentTime = 0
    clickSound.play()

    document.querySelectorAll(".answer").forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct")
        } else {
            button.classList.add("incorrect")
        }

        button.disabled = true
    })

    const currentQuestion = questions[currentQuestionIndex]
    const selected = currentQuestion.answers.find(
        a => a.text === answerClicked.textContent
    )

    if (answerClicked.dataset.correct === "true") {
        totalCorrect++
        $answerFeedback.innerText = "Acertou! " + selected.feedback
    } else {
        $answerFeedback.innerText = "Errou! " + selected.feedback
    }

    $nextQuestionButton.classList.remove("hide")
}

function finishGame() {
    const totalQuestions = questions.length
    const performance = Math.floor(totalCorrect * 100 / totalQuestions)

    let message = ""

    switch (true) {
        case (performance >= 90):
            message = "Excelente! :)"
            break
        case (performance >= 70):
            message = "Muito bom :)"
            break
        case (performance >= 50):
            message = "Bom"
            break
        default:
            message = "Pode melhorar :("
    }

    $questionsContainer.innerHTML =
    `
    <p class="final-message">
        Você acertou ${totalCorrect} de ${totalQuestions} questões!
        <span>Resultado: ${message}</span>
    </p>

    <img src="gatinho.jpeg" class="final-img" id="final-img">

    <button onclick=window.location.reload() class="button">
      Refazer teste
    </button>
    `
    setTimeout(() => {
    const img = document.getElementById("final-img")
    if (img) {
        img.classList.add("show")
    }
}, 100)
}





















const questions = [
{
    question: "A combustão completa de um hidrocarboneto se difere da incompleta pela quantidade disponível no ambiente de um gás específico. Qual a consequência direta dessa diferença nos produtos formados pelas duas reações?",
    answers: [
        { text: "A combustão completa produz monóxido de carbono e fuligem, a incompleta produz gás carbônico e água. ", correct: false, 
            feedback: "Está invertida: a combustão completa forma CO₂ e H₂O, enquanto CO e fuligem aparecem na incompleta." },
        { text: " Mesmo com a diferença nos processos, os produtos são os mesmos, porque ambas são reações com combustíveis fósseis. ", correct: false, 
            feedback: "Os produtos não são os mesmos; a quantidade de oxigênio altera o que é formado." },
        { text: "A combustão completa produz apenas água, e a incompleta produz apenas hidrocarbonetos policíclicos aromáticos. ", correct: false, 
            feedback: "A combustão completa não produz só água (também forma CO₂) e a incompleta não gera apenas HPAs." },
        { text: "A combustão completa produz gás carbônico e água, e a incompleta produz monóxido de carbono e fuligem, além de água e HPAs.", correct: true, 
            feedback: " A combustão completa produz água e CO2, enquanto a incompleta produz água, CO, fuligem e os hidrocarbonetos não queimados. " }
    ]
},
{
    question: "A chama de uma combustão completa costuma ser azul, enquanto a chama de uma combustão incompleta tende a ser amarela ou alaranjada. O que explica essa diferença visual?",
    answers: [
       { text: "A chama azul é mais fria do que a amarela, por isso produz menos luz visível.", correct: false, 
        feedback: "A temperatura das chamas não impacta a cor." },
        { text: "A chama amarela é causada pela queima de partículas de fuligem na combustão incompleta. ", correct: true, 
            feedback: "A combustão incompleta libera fuligem, que sofre incandescência com o calor da chama."},
        { text: "A chama azul ocorre na ausência de oxigênio, enquanto a amarela ocorre no excesso de oxigênio.", correct: false, 
            feedback: "A chama azul deriva da combustão completa, caracterizada pela quantidade suficiente de oxigênio, enquanto a amarela deriva da incompleta, na qual há ausência de oxigênio suficiente." },
        { text: "A chama azul indica a presença de monóxido de carbono, enquanto a amarela indica a presença de gás carbônico.", correct: false, 
            feedback: " A chama azul deriva da combustão completa, na qual é liberado o gás carbônico, quanto a amarela deriva da incompleta, na qual é liberado o monóxido de carbono. " }
    ]
},
{
    question: "Sobre os produtos da combustão de hidrocarbonetos, escolha a opção correta:",
    answers: [
        { text: "o CO₂ é formado preferencialmente em condições de pouco oxigênio", correct: false, 
            feedback: "O CO₂ é formado pela combustão completa, ou seja, quando há oxigênio suficiente para oxidar totalmente o carbono." },
        { text: "o CO é formado quando há oxigênio suficiente", correct: false, 
            feedback: "Se há oxigênio suficiente, o carbono continua sendo oxidado até formar CO₂. O CO é formado justamente por essa falta de oxigênio." },
        { text: "a fuligem é formada quando a combustão é completa", correct: false, 
            feedback: "A fuligem surge quando a combustão é incompleta, com forte deficiência de oxigênio, o que impede a oxidação do carbono." },
        { text: "o CO pode ser formado em combustão incompleta", correct: true, 
            feedback: "Quando o oxigênio é insuficiente, o carbono não é totalmente oxidado até CO₂, formando o CO, um produto intermediário da oxidação do carbono." }
    ]
},
{
    question: "Na combustão incompleta de um hidrocarboneto, a formação de CO em vez de CO₂ ocorre porque:",
    answers: [
        { text: "o carbono reage com hidrogênio antes do oxigênio", correct: false, 
            feedback: "Durante a combustão, tanto o carbono quanto o hidrogênio reagem com o oxigênio, não entre si." },
        { text: "não há oxigênio suficiente para oxidar completamente o carbono", correct: true, 
            feedback: "A formação de CO ocorre justamente porque o carbono sofre uma oxidação parcial, quando o O₂ disponível é limitado, impedindo que o carbono sofra a combustão completa." },
        { text: "o CO₂ se decompõe espontaneamente em CO", correct: false, 
            feedback: "O CO₂ é uma molécula muito estável e não se decompõe espontaneamente nessas condições." },
        { text: "o hidrogênio impede a formação de CO₂", correct: false, 
            feedback: "O hidrogênio também reage com oxigênio formando H₂O, mas não interfere diretamente na formação de CO₂ a esse ponto." }
    ]
},
{
    question: " A combustão completa do propano (C₃H₈) ocorre segundo a equação: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O + energia. Sabendo que a combustão de 1 mol de propano libera 2220 kJ, escolha a alternativa correta:",
    answers: [
        { text: "A reação é endotérmica, pois absorve energia. ", correct: false, 
            feedback: "Não absorve energia." },
        { text: "A combustão de 2 mols de propano libera 1110 kJ.", correct: false,
             feedback: "2 mol liberariam 4440 kJ, não 1110." },
        { text: "A reação é exotérmica, pois libera energia para o ambiente.", correct: true, 
            feedback: "A combustão de hidrocarbonetos sempre libera energia, sendo uma reação exotérmica." },
        { text: "A energia liberada não depende da quantidade de combustível. ", correct: false, 
            feedback: "Quanto mais combustível, mais energia liberada." }
    ]
},
{
    question: "Considerando que a combustão de 1 mol etanol(C2H6O) libera cerca de 1370 kJ, enquanto a combustão de 1 mol de octano (C8H18), principal componente da gasolina, libera cerca de 5470 kJ. Com base nesses dados, se queimarmos 2 mols de cada combustível, qual será a diferença de energia liberada entre eles?",
    answers: [
        { text: "4100 kJ", correct: false, 
             feedback: "" 
        },
        { text: " 6840 kJ ", correct: false, 
             feedback: "" 
        },
        { text: " 8200 kJ", correct: true, 
            feedback: "Etanol: 2x1370=2740; Octano:2X5470=10.940; Diferença:10940-2740=8.200." },
        { text: "10940 kJ", correct: false, 
            feedback: "" }
    ]
},
{
    question: "Em uma situação de baixa concentração de oxigênio, a combustão de um hidrocarboneto pode produzir algumas substâncias altamente tóxicas ou poluentes. Quais são os impactos decorrentes dos produtos exclusivos da combustão incompleta?",
    answers: [
        { text: "Diminuição da concentração de oxigênio (O₂) na atmosfera e poluição dos oceanos.", correct: false, 
            feedback: "O oxigênio consumido na combustão não é suficiente para diminuir a concentração da atmosfera; e a poluição dos oceanos não é impacto direto da combustão incompleta." },
        { text: "Aumento do gás principal do efeito estufa (CO₂) e destruição da camada de ozônio.", correct: false, 
            feedback: "O gás carbônico não é produto exclusivo da combustão incompleta, como o enunciado pede." },
        { text: "Intoxicação por monóxido de carbono (CO) e danos ao sistema respiratório pela fuligem.", correct: true, 
            feedback: "O monóxido de carbono é altamente tóxico, e a fuligem pode causar diversos problemas respiratórios." },
        { text: "Poluição dos oceanos pelo vazamento de petróleo e ocorrência da chuva ácida.", correct: false, 
            feedback: "O vazamento de petróleo não é impacto direto da combustão incompleta." }
    ]
},
{
    question: "A queima de combustíveis fósseis libera, além do CO₂, óxidos de nitrogênio e dióxido de enxofre, dependendo das impurezas do combustível e da temperatura. Qual efeito ambiental está diretamente ligado a esses dois poluentes?",
    answers: [
        { text: "Aquecimento global acelerado pelo efeito estufa.", correct: false, 
            feedback: "O aquecimento global é ligado ao CO₂ e outros gases do efeito estufa." },
        { text: "Formação de chuva ácida, que acidifica solos e rios.", correct: true, 
            feedback: "Os compostos citados reagem com água e geram ácido nítrico e ácido sulfúrico, que precipitam como chuva ácida. " },
        { text: "Aumento da camada de ozônio troposférica, que causa câncer de pele.", correct: false, 
            feedback: "O dióxido de enxofre não tem relação com a camada de ozônio troposférica." },
        { text: "Redução da camada de ozônio estratosférica pelos CFCS.", correct: false, 
            feedback: " A destruição da camada de ozônio é causada somente pelos CFCS, que não são liberados na combustão incompleta." }
    ]
},
{
    question: "O etanol, ou álcool etílico, é um composto orgânico líquido, incolor, inflamável e volátil, utilizado como combustível, solvente e em bebidas alcoólicas. A reação de combustão deste hidrocarboneto, não balanceada, é dada abaixo: X C2H6O + Y O2 → Z CO2 + W H2O. Os valores de X, Y, Z e W são respectivamente:",
    answers: [
        { text: "2, 6, 3 e 2", correct: false, 
            feedback: "" },
        { text: "1, 5, 2 e 1", correct: false, 
            feedback: "" },
        { text: "1, 3, 2 e 3", correct: true, 
            feedback: "Essa é a única que mantém a lei da conservação da massa, ou seja, o número de átomos de cada elemento é o mesmo antes e depois da reação. " },
        { text: "3, 2, 1 e 2", correct: false, 
            feedback: "" }
    ]
},
{
    question: "“A combustão de hidrocarbonetos, compostos constituídos por 1._______ e 2.______, é uma reação exotérmica que ocorre entre um combustível e o 3._______, produzindo 4._________, água e energia.” As palavras que completam corretamente as lacunas são:",
    answers: [
        { text: "1. cálcio 2. hidrogênio 3. oxigênio 4. ácido carboxílico", correct: false, 
            feedback: "" },
        { text: " 1. carbono 2. hidrogênio 3. nitrogênio 4. monóxido de carbono ", correct: false, 
            feedback: "" },
        { text: "1. carbono 2. oxigênio 3. hidrogênio 4. dióxido de carbono", correct: false, 
            feedback: "" },
        { text: "1. carbono 2. hidrogênio 3. oxigênio 4. dióxido de carbono", correct: true, 
            feedback: "Essa opção está correta porque os hidrocarbonetos são compostos formados por carbono e hidrogênio, e sua combustão ocorre com oxigênio, produzindo dióxido de carbono." }
    ]
}
]
