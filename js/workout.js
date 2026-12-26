
document.addEventListener("DOMContentLoaded", () => {

    const programsSection = document.querySelector("#programs");

    if (!programsSection) return;

    // CREATE WORKOUT EXPLORER
    const explorer = document.createElement("section");

    explorer.className = "section dark";
    explorer.id = "workout-explorer";

    explorer.innerHTML = `
        <div class="section-head">
            <div>
                <span class="kicker">FIND YOUR FOCUS</span>
                <h2>EXPLORE YOUR <em>TRAINING</em></h2>
            </div>
            <p class="muted">
                Discover what each training style focuses on.
            </p>
        </div>

        <div class="tools">
            <div class="tool">
                <h3>CHOOSE YOUR PROGRAM</h3>

                <button class="btn workout-option" data-workout="strength">
                    STRENGTH TRAINING →
                </button>

                <button class="btn workout-option" data-workout="cardio">
                    CONDITIONING →
                </button>

                <button class="btn workout-option" data-workout="mobility">
                    MOBILITY →
                </button>
            </div>

            <div class="tool">
                <span class="kicker">PROGRAM DETAILS</span>
                <div class="result" id="workoutDetails" aria-live="polite">
                    Select a training program to explore its details.
                </div>
            </div>
        </div>
    `;

    programsSection.parentNode.insertBefore(
        explorer,
        programsSection.nextSibling
    );

    // WORKOUT INFORMATION
    const workouts = {
        strength: {
            title: "STRENGTH TRAINING",
            description: "Build movement skills and learn fundamental strength exercises.",
            benefits: [
                "Learn proper exercise technique",
                "Develop movement coordination",
                "Build consistent training habits"
            ]
        },

        cardio: {
            title: "CONDITIONING",
            description: "Explore activities that develop cardiovascular endurance.",
            benefits: [
                "Improve movement endurance",
                "Practice coordination",
                "Develop active lifestyle habits"
            ]
        },

        mobility: {
            title: "MOBILITY TRAINING",
            description: "Explore controlled movements that support flexibility and mobility.",
            benefits: [
                "Practice comfortable movement",
                "Improve movement control",
                "Develop body awareness"
            ]
        }
    };

    const details = document.getElementById("workoutDetails");

    document.querySelectorAll(".workout-option").forEach(button => {

        button.addEventListener("click", () => {

            const selectedWorkout = button.dataset.workout;
            const workout = workouts[selectedWorkout];

            details.innerHTML = `
                <h3>${workout.title}</h3>

                <p>${workout.description}</p>

                <h4>PROGRAM HIGHLIGHTS</h4>

                <ul>
                    ${workout.benefits.map(item =>
                        `<li>${item}</li>`
                    ).join("")}
                </ul>

                <p class="fine">
                    Follow a comfortable pace and seek guidance
                    from a qualified trainer.
                </p>
            `;

            document.querySelectorAll(".workout-option")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");

        });

    });

});
