function addAssignment() {

    let assignment =
        document.getElementById("assignment").value;

    let li = document.createElement("li");

    li.textContent = assignment;

    document
        .getElementById("assignmentList")
        .appendChild(li);

    document.getElementById("assignment").value = "";
}

function generatePlan() {

    let goal =
        document.getElementById("studyGoal").value;

    let plan =
        "Study Plan:\n\n" +
        "1. Spend 1 hour on " + goal + "\n" +
        "2. Take notes\n" +
        "3. Practice problems\n" +
        "4. Revise before sleep";

    document.getElementById("plan").innerText = plan;
}
