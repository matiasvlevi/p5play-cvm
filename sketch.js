function setup() {
    createCanvas(innerWidth, innerHeight);

    player = new Sprite();
    player.w = 36;
    player.h = 50;

    ground = new Sprite();
    ground.y = innerHeight-50;
    ground.w = 400;
    ground.h = 50;
    ground.collider = 'static';

    world.gravity.y = 9.81;
}

function draw() {
    background(51);
}