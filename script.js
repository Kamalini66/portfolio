/* ================= DARK MODE ================= */

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});


/* ================= PROJECT FILTER ================= */

function filterProjects(category){

    const projects =
        document.querySelectorAll(".project-card");

    projects.forEach(project => {

        if(category === "all"){

            project.style.display = "block";

        }

        else if(project.classList.contains(category)){

            project.style.display = "block";

        }

        else{

            project.style.display = "none";

        }

    });

}