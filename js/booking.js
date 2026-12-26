
document.addEventListener("DOMContentLoaded", () => {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) return;

    const nameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const planInput = document.getElementById("plan");
    const messageInput = document.getElementById("message");
    const bookingMessage = document.getElementById("bookingMessage");

    // MEMBERSHIP SELECTION
    document.querySelectorAll("[data-plan]").forEach(button => {

        button.addEventListener("click", () => {

            const selectedPlan = button.dataset.plan;

            planInput.value =
                selectedPlan + " membership";

        });

    });

    // FORM SUBMISSION
    bookingForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const plan = planInput.value;
        const message = messageInput.value.trim();

        // NAME VALIDATION
        if (name.length < 2) {
            showMessage("Please enter a valid name.", "error");
            nameInput.focus();
            return;
        }

        // EMAIL VALIDATION
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            emailInput.focus();
            return;
        }

        // SUCCESS MESSAGE
        showMessage(
            `Thank you, ${name}! Your ${plan} enquiry has been prepared successfully.`,
            "success"
        );

        console.log("IRONVAULT Booking Enquiry:", {
            name,
            email,
            plan,
            message
        });

        bookingForm.reset();

    });

    // MESSAGE DISPLAY
    function showMessage(message, type) {

        bookingMessage.textContent = message;

        bookingMessage.classList.remove("success", "error");
        bookingMessage.classList.add(type);

    }

});
