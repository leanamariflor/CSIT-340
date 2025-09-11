
// ------------------- Patuti Movement -------------------
// 0 = idle
// 1 = left
// 2 = right
// 3 = jump
// 4 = dock

let curPos = 0; 
let curSp = 0;   
let arrow = { left: 37, up: 38, right: 39, down: 40 }; 
let isActItRunning = false; 

let moves = [
    [ "images/patuti/idle-1.png", "images/patuti/idle-2.png" ],
    [ "images/patuti/left-1.png","images/patuti/left-2.png","images/patuti/left-3.png","images/patuti/left-4.png","images/patuti/left-5.png" ],
    [ "images/patuti/right-1.png","images/patuti/right-2.png","images/patuti/right-3.png","images/patuti/right-4.png","images/patuti/right-5.png" ],
    [ "images/patuti/jump-1.png","images/patuti/jump-2.png","images/patuti/jump-3.png","images/patuti/jump-4.png","images/patuti/jump-5.png","images/patuti/jump-6.png","images/patuti/jump-7.png" ],
    [ "images/patuti/dock-4.png","images/patuti/dock-4.png","images/patuti/dock-4.png","images/patuti/dock-4.png","images/patuti/dock-4.png" ]
];

// ------------------- Main Animation Function -------------------
function actIt() {
    patuti.attr("src", moves[curPos][curSp]);

    curSp = (curSp + 1) % moves[curPos].length;

    // ------------------- LEFT MOVE -------------------
    if (curPos == 1) {
        isActItRunning = true;

        if (curSp > 2) { 
            const hitWall = check_if_patuti_position_exceeds_area(patuti.position().left);
            if (!hitWall) {
                patuti.css("left", (patuti.position().left - patuti_speed) + "px");
            }
        }

        if (curSp == 0) { 
            curPos = 0; curSp = 1;
        }

        isActItRunning = false;
    }

    // ------------------- RIGHT MOVE -------------------
    if (curPos == 2) {
        isActItRunning = true;

        if (curSp > 2) { 
            const hitWall = check_if_patuti_position_exceeds_area(patuti.position().left + patuti.width());
            if (!hitWall) {
                patuti.css("left", (patuti.position().left + patuti_speed) + "px");
            }
        }

        if (curSp == 0) { 
            curPos = 0; curSp = 1;
        }

        isActItRunning = false;
    }


    // ------------------- JUMP -------------------
    if (curPos == 3) {
        isActItRunning = true;

        if (curSp > 2) {
            patuti.css("top", (patuti.position().top - patuti_jump_height) + "px");
        }

        if (curSp == 0) {
            setTimeout(function () {
                curPos = 0; curSp = 1;
                patuti.css("top", "");       
                patuti.css("bottom", "0px");  
                isActItRunning = false;
            }, 200); 
        }
    }

    // ------------------- DOCK -------------------
    if (curPos == 4) {
        isActItRunning = true;

        if (curSp == 0) { 
            curPos = 0; curSp = 1;
        }

        isActItRunning = false;
    }
}

function moveIt(i) {
    curPos = i + 1; 
    curSp = 0;      
}

// ------------------- Controls -------------------
$(document).ready(function () {
    setInterval(actIt, 100);

    $("body").keydown(function (e) {
        switch (e.which) {
            // Arrow keys
            case arrow.left: // 37
            case 65: // 'A'
                if (!isActItRunning) moveIt(0); // Move left
                break;
            case arrow.right: // 39
            case 68: // 'D'
                if (!isActItRunning) moveIt(1); // Move right
                break;
            case arrow.up: // 38
            case 87: // 'W'
            case 32: // Space
                if (!isActItRunning) moveIt(2); // Jump
                break;
            case arrow.down: // 40
            case 83: // 'S'
                if (!isActItRunning) moveIt(3); // Dock
                break;
        }
    });
});
