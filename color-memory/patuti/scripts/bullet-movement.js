// ------------------- GAME OBJECTS -------------------
let bulletV = null; // Random vertical bullet
let bulletH = null; // Random horizontal bullet

let cherryX = 0;
const cherryY = 200;
let cherryActive = false;
const cherrySpeed = 2;

// ------------------- CHERRY -------------------
function spawnCherry() {
    cherryX = 0;
    cherryActive = true;
    $("#cherry").css({ left: cherryX + "px", top: cherryY + "px", display: "block" });
}

function moveCherry() {
    if (!cherryActive) return;

    cherryX += cherrySpeed;
    $("#cherry").css("left", cherryX + "px");

    if (cherryX > $("#game").width()) {
        cherryActive = false;
        $("#cherry").hide();
        setTimeout(spawnCherry, 2000);
    }

    checkCherryCollision();
}

function checkCherryCollision() {
    if ($("#cherry").is(":visible") && collision($("#patuti"), $("#cherry"))) {
        increaseLife(5); 
        cherryActive = false;
        $("#cherry").hide();
        setTimeout(spawnCherry, 2000);
    }
}

// ------------------- BULLETS -------------------
function handleVerticalBullet() {
    if (!bulletV || !bulletV.isDown) {
        bulletV = bullets_v[Math.floor(Math.random() * bullets_v.length)];
    }

    if (check_bullet_hits_floor(bulletV.type) || check_bullet_hits_patuti(bulletV.type)) {
        if (check_bullet_hits_patuti(bulletV.type)) decrement_life();
        bulletV.isDown = false;
        set_bullet_v_initial_position(bulletV.type);
    } else {
        bulletV.isDown = true;
        bullet_down(bulletV.type);
    }
}

function handleHorizontalBullet() {
    if (!bulletH || !bulletH.isMoving) {
        bulletH = bullets_h[Math.floor(Math.random() * bullets_h.length)];
    }

    if (check_bullet_hits_wall(bulletH.type) || check_bullet_hits_patuti(bulletH.type)) {
        if (check_bullet_hits_patuti(bulletH.type)) decrement_life();
        bulletH.isMoving = false;
        set_bullet_h_initial_position(bulletH.type);
    } else {
        bulletH.isMoving = true;
        bullet_move_left(bulletH.type);
    }
}

// ------------------- GAME LOOP -------------------
function gameLoop() {
    moveCherry();
    handleVerticalBullet();
    handleHorizontalBullet();
    check_patuti_out_of_bounds(); 

    if (life > 0) {
        anim_id = requestAnimationFrame(gameLoop);
    } else {
        stop_the_game();
        game_over_display();
    }
}

// ------------------- START GAME -------------------
$(function () {
    setTimeout(spawnCherry, 1000); 
    anim_id = requestAnimationFrame(gameLoop);
});
