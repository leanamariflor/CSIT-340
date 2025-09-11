



function increaseLife(amount) {
    let newLife = Math.min(life + amount, 5); 
    for (let i = life; i < newLife; i++) {
        $(`#score-bar .bar:eq(${i})`).show();
    }
    life = newLife;
}




function bullet_down(bullet) {
    let bullet_current_position = parseInt(bullet.css("top"));
    bullet.css("top", bullet_current_position + bullet_v_speed);
}


function bullet_move_left(bullet) {
    let bullet_current_position = parseInt(bullet.css("right"));
    bullet.css("right", bullet_current_position + bullet_h_speed);
}


function check_bullet_hits_floor(bullet) {
    return collision(bullet, floor);
}

function check_bullet_hits_wall(bullet) {
    return collision(bullet, wall);
}

function check_bullet_hits_patuti(bullet) {
    return collision(bullet, patuti);
}

// ----------------- RESET BULLETS -----------------

function set_bullet_v_initial_position(bullet_v) {
    bullet_v.css("top", bullet_v_initial_position);
}

function set_bullet_h_initial_position(bullet_h) {
    bullet_h.css("right", bullet_h_initial_position);
}

// ----------------- PATUTI AREA CHECK -----------------

function check_if_patuti_position_exceeds_area(patuti_current_position) {
    const area_start_position = 0;
    const area_end_position = area.width();

    if (patuti_current_position >= area_start_position && patuti_current_position <= area_end_position) {
        return false;
    }
    return true;
}

function check_patuti_out_of_bounds() {
    let patuti_left = patuti.position().left;
    let patuti_right = patuti.position().left + patuti.width();

    if (patuti_left < 0 || patuti_right > area.width()) {
        make_patuti_fall(); 
    }
}

function make_patuti_fall() {
    let hp_lost = 0; 

    let fall_interval = setInterval(function () {
        let patuti_top = parseInt(patuti.css("top"));

       
        patuti.css("top", patuti_top + 5);

        if (patuti_top % 20 === 0 && hp_lost < 10) {
            life--;
            decrement_score_bar();
            hp_lost++;

            if (life <= 0) {
                clearInterval(fall_interval);
                stop_the_game();
                game_over_display();
                return;
            }
        }

        if (collision(patuti, floor)) {
            clearInterval(fall_interval);

            if (life > 0) {
                patuti.css("top", 0);
                patuti.css("left", area.width() / 2 - patuti.width() / 2);
            }
        }
    }, 50);
}

// ----------------- LIFE & SCORE -----------------

function decrement_life() {
    life--;
    decrement_score_bar();
}

function decrement_score_bar() {
    $(`#score-bar .bar:eq(${life})`).hide();
}

// ----------------- GAME CONTROL -----------------

function stop_the_game() {
    cancelAnimationFrame(anim_id);
}

function check_if_bullets_has_down(bullets) {
    for (let i = 0; i < bullets.length; i++) {
        if (bullets[i].isDown === true) {
            return true;
        }
    }
    return false;
}

function game_over_display() {
    game.hide();
    game_over.show();
}

function game_restart() {
    location.reload();
}
