
/* =========================================
   PROJECT INFORMATION
========================================= */

const projects = {

    /* =====================================
       MOUSE MAYHEM
    ===================================== */

    "mouse-mayhem": {

        title: "Mouse Mayhem",

        category: "Game Design 1 Project",

        description:
            "Mouse Mayhem is a game made by Enrico, Mirtyn, Jasper and me. We made this game for our Game Design 1 course, where we had to combine game concepts from our previous individual projects with a concept we were assigned as a group. The assignment was then to combine these ideas to come up with a completely new game. So we combined King of the Hill with Mario Kart, and Mouse Mayhem came to life!",

        input:
            "Together with Mirtyn, I was assigned to work on everything programming-related because I am quite a nerd when it comes to programming. I created the main gameplay mechanics alongside Mirtyn, and I worked on the power-up and scoring systems of the game.",

        technologies:
            "Unity game engine, C# coding & Photoshop for UI design",

        learning:
            `This was the first project that taught me how to work in a team on an actual game project. It was a very fun experience, and I was very happy with the team members I was able to work with. I also learned more about programming and other aspects of game development thanks to my team members.

Since it was my first time working in a group like this, it taught me a lot about planning, completing tasks and meeting expectations throughout the semester.

The development process had its ups and downs, but it ended up being a fun and successful experience that marked the beginning of my journey in collaborative game development!`,

        image:
            "images/projects/mouse-mayham.png"

    },


    /* =====================================
       KNACK LEVEL REMAKE
    ===================================== */

    "portfolio": {

        title: "Knack Level remake",

        category: "Platform Development 2 Assignment",

        description:
            "This was a Platform Development 2 assignment where we had to remake a level from one of the three video games we had written about. The three games I wrote about were Knack, Resident Evil Requiem, and The Last of Us. My teacher assigned me to remake a level from Knack.",

        input:
            "Solo project",

        technologies:
            "Unity & C# code",

        learning:
            "I really enjoyed this assignment because I got to remake a level from one of my favorite games, Knack. That gave me extra motivation to work on the project. It was my first chance to spend a lot of time experimenting with Unity, and I also learned more about C# along the way. The experience made me want to keep using Unity in future projects.",

        image:
            "images/projects/Knack Level Remake_Gif.gif"

    },


    /* =====================================
       RETAKE EXAM PD2
    ===================================== */

    "platformer": {

        title: "Retake minigame",

        category: "Platform Development 2 Retake Exam",

        description:
            "For this Platform Development 2 retake exam, I had four hours to create a minigame that met all the requirements of the exam brief.",

        input:
            "I mad this completetly on my own",

        technologies:
            "Unity and C#",

        learning:
            "While preparing for my Platform Development 2 retake, I wrote C# scripts for common gameplay features. We were allowed to prepare scripts in advance and reuse them during the exam as needed. This helped me implement some features faster during the exam, and writing the scripts gave me more practice with C#. My project earned the highest grade among the students who took the retake exam. So it ended up being a great succes.",

        image:
            "images/projects/RetakePD2Gif.gif"

    },


    /* =====================================
       KVEEKAY HARDCORE SMP PLUGIN
    ===================================== */

    "minecraft-plugin": {

        title: "Kveekay Hardcore SMP Plugin",

        category: "Java Programming",

        description:
            "I made this plugin all by myself in Jave code, for my own custom Hardcore SMP containing over 40 players, i made it to implement more mechanics to the server to make the server thrilling and have some fun mechanics implemented to fit the concept of the server",

        input:
            "",

        technologies:
            "Java, Spigot API and IntelliJ IDEA",

        learning:
            "I taught myself Java to build a custom plugin for my Hardcore Minecraft server. It was my first time programming in Java, and the project taught me how to handle in-game events and build server-side gameplay features. I created a one-hour grace period that let players respawn during their first hour after joining. I also split the island in two, with the Red and Blue teams each starting on their own side. When a player was eliminated, the plugin broadcast a custom death message, played a sound everyone on the server could hear, and set off a firework at the exact spot where the player died.",

        image:
            "images/projects/Kveekay_SMP_Hardcore_3.png"

    }

};


/* =========================================
   GET PROJECT FROM URL
========================================= */

const params = new URLSearchParams(window.location.search);

const projectID = params.get("project");

const project = projects[projectID];


/* =========================================
   DISPLAY PROJECT
========================================= */

if (project) {

    // Change browser title

    document.title = project.title + " | Kobe Van Keer";


    // Display category

    document.getElementById("project-category").textContent =
        project.category || "";


    // Display title

    document.getElementById("project-title").textContent =
        project.title || "";


    // Display description

    document.getElementById("project-description").textContent =
        project.description || "";


    /* =====================================
       DISPLAY INPUT
    ===================================== */

    const inputElement = document.getElementById("project-input");

    const inputSection = inputElement.closest(".project-description-section");

    inputElement.textContent = project.input || "";


    // Hide My Input for solo projects

    if (
        projectID === "minecraft-plugin" ||
        projectID === "portfolio" ||
        projectID === "platformer"
    ) {

        inputSection.style.display = "none";

    } else {

        inputSection.style.display = "";

    }


    // Display technologies

    document.getElementById("project-technologies").textContent =
        project.technologies || "";


    // Display learning

    document.getElementById("project-learning").textContent =
        project.learning || "";


    /* =====================================
       DISPLAY PROJECT IMAGE
    ===================================== */

    const image = document.getElementById("project-image");

    const placeholder = document.getElementById("image-placeholder");

    if (project.image) {

        image.onload = function() {

            image.hidden = false;

            placeholder.hidden = true;

        };


        image.onerror = function() {

            image.hidden = true;

            placeholder.hidden = false;

            placeholder.textContent =
                "Project image not available yet.";

        };


        image.src = project.image;

        image.alt = project.title;

    } else {

        image.hidden = true;

        placeholder.hidden = false;

        placeholder.textContent =
            "Project image not available yet.";

    }

}


/* =========================================
   PROJECT NOT FOUND
========================================= */

else {

    document.title = "Project Not Found | Kobe Van Keer";


    document.getElementById("project-category").textContent =
        "Error";


    document.getElementById("project-title").textContent =
        "Project not found";


    document.getElementById("project-description").textContent =
        "The project you are looking for does not exist.";


    document.getElementById("project-input").textContent =
        "";


    document.getElementById("project-technologies").textContent =
        "";


    document.getElementById("project-learning").textContent =
        "";

}


/* =========================================
   EXTERNAL PROJECT LINKS
========================================= */

const projectLinks = {

    /* =====================================
       MOUSE MAYHEM ITCH.IO
    ===================================== */

    "mouse-mayhem": {

        url:
            "https://mirtynk.itch.io/mouse-mayhem",

        text:
            "Play on itch.io",

        icon: `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2">

                <rect x="2" y="6"
                      width="20" height="12"
                      rx="5"/>

                <path d="M7 9v6M4 12h6"/>

                <circle cx="16" cy="10" r="1"/>

                <circle cx="19" cy="14" r="1"/>

            </svg>
        `

    },


    /* =====================================
       HARDCORE SMP YOUTUBE PLAYLIST
    ===================================== */

    "minecraft-plugin": {

        url:
            "https://youtube.com/playlist?list=PLIk94BSXiTtY&si=SN2X4QVYM5BYAbq7",

        text:
            "Watch on YouTube",

        icon: `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2">

                <rect x="2" y="5"
                      width="20" height="14"
                      rx="4"/>

                <path d="M10 8l6 4-6 4z"
                      fill="currentColor"/>

            </svg>
        `

    }

};


/* =========================================
   DISPLAY EXTERNAL PROJECT BUTTON
========================================= */

const projectLinkContainer =
    document.getElementById("project-link-container");

const projectLink =
    document.getElementById("project-link");

const projectLinkText =
    document.getElementById("project-link-text");

const projectLinkIcon =
    document.getElementById("project-link-icon");


const currentProjectLink = projectLinks[projectID];


if (
    projectLinkContainer &&
    projectLink &&
    projectLinkText &&
    projectLinkIcon
) {

    if (currentProjectLink) {

        projectLink.href = currentProjectLink.url;

        projectLinkText.textContent = currentProjectLink.text;

        projectLinkIcon.innerHTML = currentProjectLink.icon;

        projectLinkContainer.hidden = false;

    } else {

        projectLinkContainer.hidden = true;

    }

}
