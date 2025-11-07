function setup() {
    createCanvas(innerWidth, innerHeight);

    player = new Sprite();
    player.w = 36;
    player.h = 50;
    player.rotationLock = true;
    player.color = color(180, 255, 20);

    ground = new Sprite();
    ground.y = innerHeight-50;
    ground.w = 12000;
    ground.h = 50;
    ground.collider = 'static';
    ground.color = color(255, 120, 50);

    ground2 = new Sprite();
    ground2.y = innerHeight-250;
    ground2.w = 300;
    ground2.h = 30;
    ground2.collider = 'static';
    ground2.color = color(255, 120, 50);

    platforms = new Group();
    platforms.add(ground);
    platforms.add(ground2);

    world.gravity.y = 39.81;
}

function draw() {
    background(51);

    camera.y = player.y - 100;

    if (kb.pressing('left')) {
        player.vel.x = -8;
    }

    if (kb.pressing('right')) {
        player.vel.x = 8;
    }

    if (player.colliding(platforms)) {
        if (kb.pressing('up')) {
            player.vel.y = -16;
        }
    }
}