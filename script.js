var user_score = 0;
var ai_score = 0;

const jsConfetti = new JSConfetti();

function play(user) {

    const choices = ["rock", "paper", "scissor"];

    let ai = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user_choice").innerHTML = user;
    document.getElementById("ai_choice").innerHTML = ai;

    if (user == ai) {

        document.getElementById("result").innerHTML = "It's a Draw!";

    }

    else if (
        user == "rock" && ai == "scissor" ||
        user == "paper" && ai == "rock" ||
        user == "scissor" && ai == "paper"
    ) {

        document.getElementById("result").innerHTML = "You Win! 🎉";

        user_score++;

        jsConfetti.addConfetti();

    }

    else {

        document.getElementById("result").innerHTML = "You Lose! 😢";

        ai_score++;

    }

    document.getElementById("u_s").innerHTML = user_score;

    document.getElementById("ai_s").innerHTML = ai_score;

}

function restart() {

    user_score = 0;
    ai_score = 0;

    document.getElementById("u_s").innerHTML = 0;
    document.getElementById("ai_s").innerHTML = 0;

    document.getElementById("user_choice").innerHTML = "Waiting...";
    document.getElementById("ai_choice").innerHTML = "Waiting...";

    document.getElementById("result").innerHTML = "Let's Play!";

}