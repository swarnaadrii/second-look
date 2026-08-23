// ========================================
// SECOND LOOK
// CHECK TOOL
// ========================================

function initCheck() {

    const input = document.getElementById("checkInput");
    const button = document.getElementById("analyzeBtn");
    const result = document.getElementById("checkResult");

    // If these elements don't exist,
    // we're not on the Check page.
    if (!input || !button || !result) {
        return;
    }


    button.addEventListener("click", function () {

        const text = input.value.trim().toLowerCase();


        // ==============================
        // EMPTY INPUT
        // ==============================

        if (text === "") {

            result.className = "check-result show";

            result.innerHTML = `
                <h3>Nothing to check yet.</h3>

                <p>
                    Paste a message, email, or link
                    into the box first.
                </p>
            `;

            return;
        }


        // ==============================
        // WARNING SIGNS
        // ==============================

        const warnings = [];


        // URGENCY

        const urgencyWords = [
            "urgent",
            "immediately",
            "right now",
            "within 24 hours",
            "today",
            "suspended",
            "expire",
            "final warning",
            "act now"
        ];


        if (
            urgencyWords.some(word =>
                text.includes(word)
            )
        ) {

            warnings.push({
                icon: "⏰",
                title: "Pressure or urgency",
                explanation:
                    "The message is trying to make you act quickly instead of giving you time to think."
            });

        }


        // SENSITIVE INFORMATION

        const sensitiveWords = [
            "password",
            "otp",
            "pin",
            "cvv",
            "card number",
            "bank account",
            "verification code"
        ];


        if (
            sensitiveWords.some(word =>
                text.includes(word)
            )
        ) {

            warnings.push({
                icon: "🔐",
                title: "Sensitive information",
                explanation:
                    "The message appears to ask for information that should normally be kept private."
            });

        }


        // LINKS

        if (
            text.includes("http://") ||
            text.includes("https://") ||
            text.includes("www.")
        ) {

            warnings.push({
                icon: "🔗",
                title: "A link is included",
                explanation:
                    "Don't trust a link simply because the message looks professional. Check where it actually leads."
            });

        }


        // UNUSUAL DOMAINS

        const suspiciousDomains = [
            ".xyz",
            ".top",
            ".click",
            ".tk",
            "bit.ly",
            "tinyurl"
        ];


        if (
            suspiciousDomains.some(domain =>
                text.includes(domain)
            )
        ) {

            warnings.push({
                icon: "🌐",
                title: "Unusual or shortened link",
                explanation:
                    "An unusual or shortened domain can make it harder to tell where a link actually goes."
            });

        }


        // PRIZES / REWARDS

        const rewardWords = [
            "you won",
            "winner",
            "prize",
            "cash prize",
            "free gift",
            "reward",
            "lottery"
        ];


        if (
            rewardWords.some(word =>
                text.includes(word)
            )
        ) {

            warnings.push({
                icon: "🎁",
                title: "Unexpected reward",
                explanation:
                    "Unexpected prizes or rewards can be used to make people click before thinking."
            });

        }


        // IMPERSONATION

        const impersonationWords = [
            "bank support",
            "account support",
            "security team",
            "admin",
            "official support"
        ];


        if (
            impersonationWords.some(word =>
                text.includes(word)
            )
        ) {

            warnings.push({
                icon: "👤",
                title: "Possible impersonation",
                explanation:
                    "A message claiming to represent an organisation should be verified through an official channel."
            });

        }


        // ==============================
        // RISK LEVEL
        // ==============================

        let level;
        let description;


        if (warnings.length >= 4) {

            level = "HIGH CAUTION";

            description =
                "Several warning signs were detected. Do not interact with the message until you verify it.";

        }

        else if (warnings.length >= 2) {

            level = "BE CAREFUL";

            description =
                "Multiple warning signs were detected. Slow down and verify the source.";

        }

        else if (warnings.length === 1) {

            level = "TAKE A SECOND LOOK";

            description =
                "One warning sign was detected. This does not automatically mean it is a scam, but it deserves checking.";

        }

        else {

            level = "NO OBVIOUS WARNING SIGNS";

            description =
                "The checker didn't detect common warning signs. This does not prove that the message is safe.";

        }


        // ==============================
        // WARNING CARDS
        // ==============================

        let warningHTML = "";


        if (warnings.length > 0) {

            warningHTML = warnings.map(warning => `

                <div class="warning-item">

                    <span class="warning-icon">
                        ${warning.icon}
                    </span>

                    <div>

                        <strong>
                            ${warning.title}
                        </strong>

                        <p>
                            ${warning.explanation}
                        </p>

                    </div>

                </div>

            `).join("");

        }

        else {

            warningHTML = `

                <div class="warning-item">

                    <span class="warning-icon">
                        ✓
                    </span>

                    <div>

                        <strong>
                            Nothing obvious detected
                        </strong>

                        <p>
                            Remember: not finding a warning
                            sign does not guarantee that something
                            is safe.
                        </p>

                    </div>

                </div>

            `;

        }


        // ==============================
        // DISPLAY RESULT
        // ==============================

        result.className =
            "check-result show";


        result.innerHTML = `

            <div class="result-heading">

                <p class="eyebrow">
                    SECOND LOOK ANALYSIS
                </p>

                <h2>
                    ${level}
                </h2>

                <p>
                    ${description}
                </p>

            </div>


            <div class="warning-list">

                ${warningHTML}

            </div>


            <div class="safe-tip">

                <strong>
                    🛡️ Safer next step
                </strong>

                <p>
                    If you're unsure, don't use the link
                    or contact details in the message.
                    Open the organisation's official app
                    or type its official website yourself.
                </p>

            </div>

        `;

    });

}


// ========================================
// START
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    initCheck
);
// ========================================
// RESULTS SCORE SYSTEM
// ========================================

function saveAwarenessScore(points) {

    let currentScore =
        Number(localStorage.getItem("secondLookScore")) || 0;

    currentScore += points;

    localStorage.setItem(
        "secondLookScore",
        currentScore
    );
}


// ========================================
// RESULTS PAGE
// ========================================

function initResults() {

    const scoreDisplay =
        document.getElementById("scoreDisplay");

    const scoreMessage =
        document.getElementById("scoreMessage");

    if (!scoreDisplay) {
        return;
    }

    const score =
        Number(localStorage.getItem("secondLookScore")) || 0;

    scoreDisplay.textContent = score;


    if (score === 0) {

        scoreMessage.textContent =
            "Start a scenario to build your score.";

    } else if (score >= 300) {

        scoreMessage.textContent =
            "🛡️ Strong digital awareness.";

    } else if (score >= 150) {

        scoreMessage.textContent =
            "👀 You're learning to take a second look.";

    } else {

        scoreMessage.textContent =
            "🌱 Keep practicing your digital awareness.";

    }
}


document.addEventListener(
    "DOMContentLoaded",
    initResults
);
// ========================================
// PLAY PAGE - GAME LOGIC
// ========================================

function makeDecision(choice) {

    const result =
        document.getElementById("gameResult");

    if (!result) {
        return;
    }


    let title = "";
    let message = "";
    let points = 0;


    // ==============================
    // CLICK THE LINK
    // ==============================

    if (choice === "click") {

        title = "⚠️ Not the safest choice";

        message =
            "The message creates urgency and asks for sensitive information. Clicking the link before checking it could put your information at risk.";

        points = 20;
    }


    // ==============================
    // REPLY
    // ==============================

    else if (choice === "reply") {

        title = "⚠️ Be careful";

        message =
            "Replying can still expose you to the person behind the message. When something feels suspicious, verify it through an independent official channel.";

        points = 40;
    }


    // ==============================
    // IGNORE
    // ==============================

    else if (choice === "ignore") {

        title = "👍 Safer choice";

        message =
            "Ignoring a suspicious message is safer than interacting with it. But you can go one step further by reporting or deleting it.";

        points = 70;
    }


    // ==============================
    // VERIFY
    // ==============================

    else if (choice === "verify") {

        title = "🛡️ Excellent choice!";

        message =
            "You spotted the warning signs and chose to verify independently. Instead of using the message's link, go directly to the organisation's official website or app.";

        points = 100;
    }


    // ==============================
    // SAVE SCORE
    // ==============================

    if (typeof saveAwarenessScore === "function") {

        saveAwarenessScore(points);

    }

    unlockCheckerBadge();
    // ==============================
    // SHOW RESULT
    // ==============================

    result.className =
        "game-result show";


    result.innerHTML = `

        <h2>
            ${title}
        </h2>

        <p>
            ${message}
        </p>

        <div class="earned-points">

            +${points} awareness points

        </div>

        <a
            href="results.html"
            class="btn primary"
        >
            View my score →
        </a>

    `;


    // Disable choices after answering

    const buttons =
        document.querySelectorAll(".choice");


    buttons.forEach(button => {

        button.disabled = true;

    });

}
// ========================================
// MULTI-SCENARIO SYSTEM
// ========================================

const scenarios = [

    {
        number: "CHALLENGE 01",

        sender: "Security Team",

        title: "Your account needs verification",

        message:
            "We detected unusual activity on your account. Your account may be suspended today unless you verify your information immediately.",

        link:
            "verify-account.example",

        extra:
            "Please enter your password and verification code to continue."
    },


    {
        number: "CHALLENGE 02",

        sender: "Delivery Service",

        title: "Your package could not be delivered",

        message:
            "We tried to deliver your package today. A small delivery fee is required before we can attempt delivery again.",

        link:
            "delivery-payment.example",

        extra:
            "Pay within 2 hours to avoid returning the package."
    },


    {
        number: "CHALLENGE 03",

        sender: "Social Media Support",

        title: "Your account has been reported",

        message:
            "Your account has received multiple reports and may be removed. Confirm your identity to prevent your account from being disabled.",

        link:
            "account-review.example",

        extra:
            "Enter your login details to complete the verification."
    }

];


let currentScenario = 0;


// ========================================
// LOAD SCENARIO
// ========================================

function loadScenario() {

    const scenario =
        scenarios[currentScenario];


    const challengeNumber =
        document.querySelector(".eyebrow");

    const sender =
        document.querySelector(".message-sender");

    const title =
        document.querySelector(".message h2");

    const message =
        document.querySelector(".message p:nth-of-type(2)");

    const link =
        document.querySelector(".fake-link");

    const extra =
        document.querySelector(".message p:nth-of-type(3)");

    const result =
        document.getElementById("gameResult");

    const nextButton =
        document.getElementById("nextScenario");


    if (!sender || !title || !link) {
        return;
    }


    challengeNumber.textContent =
        `SECOND LOOK • ${scenario.number}`;


    sender.textContent =
        scenario.sender;


    title.textContent =
        scenario.title;


    message.textContent =
        scenario.message;


    link.textContent =
        scenario.link;


    extra.textContent =
        scenario.extra;


    // Reset result

    if (result) {

        result.className =
            "game-result";

        result.innerHTML = "";

    }


    // Show choices again

    document
        .querySelectorAll(".choice")
        .forEach(button => {

            button.disabled = false;

        });


    // Hide next button

    if (nextButton) {

        nextButton.style.display =
            "none";

    }

}


// ========================================
// NEXT SCENARIO
// ========================================

function nextScenario() {

    currentScenario++;


    if (currentScenario >= scenarios.length) {

        window.location.href =
            "results.html";

        return;

    }


    loadScenario();

}


// ========================================
// OVERRIDE GAME DECISION
// ========================================

const originalMakeDecision =
    makeDecision;


makeDecision = function (choice) {

    originalMakeDecision(choice);


    const nextButton =
        document.getElementById("nextScenario");


    if (nextButton) {

        nextButton.style.display =
            "inline-flex";

    }

};


// ========================================
// START SCENARIOS
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (
            document.querySelector(".game-card")
        ) {

            loadScenario();

        }

    }
);
// ========================================
// BADGE SYSTEM
// ========================================

function updateBadges() {

    const score =
        Number(localStorage.getItem("secondLookScore")) || 0;


    // First Look

    if (score >= 100) {

        const badge =
            document.getElementById("badge-first");

        if (badge) {
            badge.classList.add("unlocked");
        }

    }


    // Scam Spotter

    if (score >= 150) {

        const badge =
            document.getElementById("badge-spotter");

        if (badge) {
            badge.classList.add("unlocked");
        }

    }


    // Digital Guardian

    if (score >= 300) {

        const badge =
            document.getElementById("badge-guardian");

        if (badge) {
            badge.classList.add("unlocked");
        }

    }


    // Second Look Master

    if (score >= 500) {

        const badge =
            document.getElementById("badge-master");

        if (badge) {
            badge.classList.add("unlocked");
        }

    }

}


document.addEventListener(
    "DOMContentLoaded",
    updateBadges
);
// =====================================================
// EDUCATIONAL LINK CHECKER
// =====================================================

function checkLink() {

    const input =
        document.getElementById("urlInput");

    const result =
        document.getElementById("checkerResult");


    if (!input || !result) {
        return;
    }


    let value =
        input.value.trim();


    if (!value) {

        result.className =
            "checker-result show";

        result.innerHTML = `

            <h2>
                ⚠️ Nothing to check yet
            </h2>

            <p>
                Paste a link or website address first.
            </p>

        `;

        return;
    }


    let score = 0;

    let signs = [];


    const lower =
        value.toLowerCase();


    // -----------------------------------------
    // 1. HTTPS
    // -----------------------------------------

    if (
        lower.startsWith("http://")
    ) {

        score += 2;

        signs.push({

            title: "No HTTPS",

            text:
                "The address uses HTTP instead of HTTPS. This deserves extra caution, although HTTPS alone does not prove a website is safe."

        });

    }


    // -----------------------------------------
    // 2. IP ADDRESS
    // -----------------------------------------

    const ipPattern =
        /https?:\/\/\d{1,3}(\.\d{1,3}){3}/;


    if (ipPattern.test(lower)) {

        score += 3;

        signs.push({

            title: "Uses an IP address",

            text:
                "A login or payment page using a raw IP address can be suspicious. Check where the link came from before continuing."

        });

    }


    // -----------------------------------------
    // 3. @ SYMBOL
    // -----------------------------------------

    if (lower.includes("@")) {

        score += 3;

        signs.push({

            title: "Contains an @ symbol",

            text:
                "The @ symbol can sometimes be used to disguise the actual destination of a URL."

        });

    }


    // -----------------------------------------
    // 4. URL SHORTENER
    // -----------------------------------------

    const shorteners = [

        "bit.ly",
        "tinyurl.com",
        "t.co",
        "goo.gl",
        "is.gd",
        "cutt.ly"

    ];


    if (
        shorteners.some(
            domain =>
                lower.includes(domain)
        )
    ) {

        score += 2;

        signs.push({

            title: "Shortened link",

            text:
                "Short links hide the final destination. If you weren't expecting one, verify it before opening."

        });

    }


    // -----------------------------------------
    // 5. SUSPICIOUS WORDS
    // -----------------------------------------

    const suspiciousWords = [

        "verify",
        "urgent",
        "suspended",
        "winner",
        "claim",
        "free",
        "password",
        "login",
        "security",
        "payment"

    ];


    const foundWords =
        suspiciousWords.filter(
            word =>
                lower.includes(word)
        );


    if (foundWords.length >= 2) {

        score += 2;

        signs.push({

            title: "Pressure or sensitive-action words",

            text:
                `The address contains terms such as "${foundWords.slice(0, 3).join(", ")}". These words aren't proof of a scam, but they are worth investigating.`

        });

    }


    // -----------------------------------------
    // 6. TOO MANY SUBDOMAINS
    // -----------------------------------------

    const cleanURL =
        lower
            .replace(/^https?:\/\//, "")
            .split("/")[0];


    const dotCount =
        (cleanURL.match(/\./g) || []).length;


    if (dotCount >= 3) {

        score += 2;

        signs.push({

            title: "Unusually complex domain",

            text:
                "The domain contains several subdomains. Complex addresses can sometimes be used to make a destination look more convincing."

        });

    }


    // -----------------------------------------
    // RESULT LEVEL
    // -----------------------------------------

    let heading = "";

    let explanation = "";


    if (score === 0) {

        heading =
            "🟢 No obvious warning signs found";

        explanation =
            "This link doesn't match the warning patterns our educational checker looks for. That does NOT guarantee that it is safe.";

    }

    else if (score <= 3) {

        heading =
            "🟡 Take a second look";

        explanation =
            "We found a few characteristics worth checking before you continue.";

    }

    else {

        heading =
            "🔴 Several warning signs";

        explanation =
            "This link contains multiple characteristics that deserve caution. Don't enter passwords, payment details or verification codes until you've independently verified the destination.";

    }


    // -----------------------------------------
    // BUILD SIGN LIST
    // -----------------------------------------

    let signHTML = "";


    if (signs.length > 0) {

        signHTML = `

            <div class="sign-list">

                ${signs.map(sign => `

                    <div class="sign-item">

                        <strong>
                            ${sign.title}
                        </strong>

                        <span>
                            ${sign.text}
                        </span>

                    </div>

                `).join("")}

            </div>

        `;

    }


    // -----------------------------------------
    // SHOW RESULT
    // -----------------------------------------

    result.className =
        "checker-result show";


    result.innerHTML = `

        <h2>
            ${heading}
        </h2>

        <div class="check-score">
            Warning score: ${score}
        </div>

        <p>
            ${explanation}
        </p>

        ${signHTML}

        <div class="check-disclaimer">

            🧠 <strong>Remember:</strong>
            No simple checker can guarantee that
            a website is safe. When something matters,
            go to the official website or app yourself
            instead of following an unexpected link.

        </div>

    `;
}
// =====================================================
// LINK DETECTIVE BADGE
// =====================================================

function unlockCheckerBadge() {

    localStorage.setItem(
        "usedLinkChecker",
        "true"
    );

}


function updateCheckerBadge() {

    const badge =
        document.getElementById(
            "badge-checker"
        );


    if (!badge) {
        return;
    }


    const used =
        localStorage.getItem(
            "usedLinkChecker"
        );


    if (used === "true") {

        badge.classList.add(
            "unlocked"
        );

    }

}


document.addEventListener(
    "DOMContentLoaded",
    updateCheckerBadge
);