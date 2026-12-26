
document.addEventListener("DOMContentLoaded", () => {

    // CREATE WORKOUT PLANNER SECTION
    const trialSection = document.querySelector("#trial");

    if (!trialSection) return;

    const planner = document.createElement("section");

    planner.className = "section dark";
    planner.id = "session-planner";

    planner.innerHTML = `
        <div class="section-head">
            <div>
                <span class="kicker">TRAINING TOOL</span>
                <h2>BUILD YOUR <em>SESSION</em></h2>
            </div>
            <p class="muted">Create a simple training session outline.</p>
        </div>

        <div class="tools">
            <div class="tool">
                <h3>SESSION PLANNER</h3>
                <p>Choose your training focus and preferred session duration.</p>

                <label for="sessionFocus">TRAINING FOCUS</label>
                <select id="sessionFocus">
                    <option value="strength">Strength Basics</option>
                    <option value="conditioning">Conditioning</option>
                    <option value="mobility">Mobility & Flexibility</option>
                </select>

                <label for="sessionDuration">SESSION DURATION</label>
                <select id="sessionDuration">
                    <option value="20">20 Minutes</option>
                    <option value="30">30 Minutes</option>
                    <option value="45">45 Minutes</option>
                </select>

                <button class="btn" id="generateSession" type="button">
                    BUILD MY SESSION →
                </button>
            </div>

            <div class="tool">
                <span class="kicker">YOUR SESSION</span>
                <h3>TRAIN WITH A PLAN</h3>
                <div class="result" id="sessionResult" aria-live="polite">
                    Your session plan will appear here.
                </div>
                <p class="fine">
                    This is a sample outline. Choose a comfortable pace and ask a
                    qualified coach if you need guidance.
                </p>
            </div>
        </div>
    `;

    trialSection.parentNode.insertBefore(planner, trialSection);

    // GENERATE SESSION
    const generateButton = document.getElementById("generateSession");
    const focusSelect = document.getElementById("sessionFocus");
    const durationSelect = document.getElementById("sessionDuration");
    const result = document.getElementById("sessionResult");

    const sessionDetails = {
        strength: {
            title: "STRENGTH BASICS",
            activity: "Practice basic movement patterns with coach guidance."
        },
        conditioning: {
            title: "CONDITIONING",
            activity: "Try comfortable-paced movement and coordination activities."
        },
        mobility: {
            title: "MOBILITY & FLEXIBILITY",
            activity: "Focus on gentle mobility and controlled flexibility movements."
        }
    };

    generateButton.addEventListener("click", () => {

        const focus = focusSelect.value;
        const duration = Number(durationSelect.value);
        const mainDuration = duration - 10;

        const selected = sessionDetails[focus];

        result.innerHTML = `
            <h3>${selected.title}</h3>

            <p><strong>Total Duration:</strong> ${duration} minutes</p>

            <p> <strong>01 — Warm-up:</strong> 5 minutes</p>

            <p>
                <strong>02 — Main Session:</strong>
                ${mainDuration} minutes
            </p>

            <p>
                ${selected.activity}
            </p>

            <p><strong>03 — Cool-down:</strong> 5 minutes</p>

            <p>✓ Your sample session is ready!</p>
        `;

    });

});
