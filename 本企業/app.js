const FIELD_WIDTH = 320;
const FIELD_HEIGHT = 440;
 
const PLAYER_WIDTH = 44;
const PLAYER_HEIGHT = 46;
 
const ENEMY_WIDTH = 24;
const ENEMY_HEIGHT = 28;
 
const BULLET_WIDTH = 14;
const BULLET_HEIGHT = 14;
 
const SPARK_WIDTH = 25;
const SPARK_HEIGHT = 28;
 
const BULLET_SPEED = 8;
 
let $start = document.getElementById('start');
 
let isPlaying = false; 
let score = 0; 
 
let img = new Image();
img.src = "./image.png";
 
let canvas = document.getElementById("canvas");
 
var ctx = canvas.getContext("2d");
canvas.width = FIELD_WIDTH;
canvas.height = FIELD_HEIGHT;
function DrawPlayer(centerX, centerY){
    let x = centerX - PLAYER_WIDTH / 2;
    let y = centerY - PLAYER_HEIGHT / 2;
    ctx.drawImage(img, 57, 1, PLAYER_WIDTH, PLAYER_HEIGHT, x, y, PLAYER_WIDTH, PLAYER_HEIGHT);
}
 
function DrawEnemy1(centerX, centerY){
    let x = centerX - ENEMY_WIDTH / 2;
    let y = centerY - ENEMY_HEIGHT / 2;
    ctx.drawImage(img, 4, 61, ENEMY_WIDTH, ENEMY_HEIGHT, x, y, ENEMY_WIDTH, ENEMY_HEIGHT);
}
 
function DrawEnemy2(centerX, centerY){
    let x = centerX - ENEMY_WIDTH / 2;
    let y = centerY - ENEMY_HEIGHT / 2;
    ctx.drawImage(img, 4, 94, ENEMY_WIDTH, ENEMY_HEIGHT, x, y, ENEMY_WIDTH, ENEMY_HEIGHT);
}
 
function DrawEnemy3(centerX, centerY){
    let x = centerX - ENEMY_WIDTH / 2;
    let y = centerY - ENEMY_HEIGHT / 2;
    ctx.drawImage(img, 4, 125, ENEMY_WIDTH, ENEMY_HEIGHT, x, y, ENEMY_WIDTH, ENEMY_HEIGHT);
}
 
function DrawBullet(centerX, centerY){
    let x = centerX - BULLET_WIDTH / 2;
    let y = centerY - BULLET_HEIGHT / 2;
    ctx.drawImage(img, 41, 46, BULLET_WIDTH, BULLET_HEIGHT, x, y, BULLET_WIDTH, BULLET_HEIGHT);
}
 
function DrawSpark(centerX, centerY, type){
    let x = centerX - SPARK_WIDTH / 2;
    let y = centerY - SPARK_HEIGHT / 2;
    if(type == 0)
        ctx.drawImage(img, 17, 340, 24, 27, x, y, SPARK_WIDTH, SPARK_HEIGHT);
    if(type == 1)
        ctx.drawImage(img, 44, 340, 30, 30, x, y, SPARK_WIDTH, SPARK_HEIGHT);
    if(type == 2)
        ctx.drawImage(img, 79, 340, 32, 32, x, y, SPARK_WIDTH, SPARK_HEIGHT);
    if(type == 3)
        ctx.drawImage(img, 116, 340, 36, 36, x, y, SPARK_WIDTH, SPARK_HEIGHT);
    if(type == 4)
        ctx.drawImage(img, 153, 340, 34, 34, x, y, SPARK_WIDTH, SPARK_HEIGHT);
    if(type == 5)
        ctx.drawImage(img, 188, 340, 28, 30, x, y, SPARK_WIDTH, SPARK_HEIGHT);
}
let playerX = FIELD_WIDTH / 2; 
let playerY = FIELD_HEIGHT * 0.85; 
 
let left = false;
let right = false;
let up = false;
let down = false;
let shot = false;
class PlayerBullet {
    constructor(startX, startY, vy) {
        this.CenterX = startX;
        this.CenterY = startY;
        this.VY = vy;
        this.IsDead = false;
    }
 
    Move(){
        this.CenterY += this.VY;
 
        if (this.CenterY < 0)
            this.IsDead = true;
    }
 
    Draw(){
        if(!this.IsDead)
            DrawBullet(this.CenterX, this.CenterY);
    }
}
 
let playerBullets = [];
document.onkeydown = (ev) =>{
    if(!isPlaying)
        return;
 
    if(ev.code == 'ArrowLeft')
        left = true;
    if(ev.code == 'ArrowUp')
        up = true;
    if(ev.code == 'ArrowRight')
        right = true;
    if(ev.code == 'ArrowDown')
        down = true;
    if(ev.code == 'Space'){
        if(shot)
            return;
        shot = true;
        playerBullets.push(new PlayerBullet(playerX, playerY - PLAYER_HEIGHT / 2, -BULLET_SPEED));
    }
}
document.onkeyup = (ev) =>{
    if(ev.code == 'ArrowLeft')
        left = false;
    if(ev.code == 'ArrowUp')
        up = false;
    if(ev.code == 'ArrowRight')
        right = false;
    if(ev.code == 'ArrowDown')
        down = false;
 
    if(ev.code == 'Space')
        shot = false;
}
function UpdatePlayer(){
    if(left && PLAYER_WIDTH / 2 < playerX)
        playerX -= 8;
    if(right && playerX < FIELD_WIDTH - PLAYER_WIDTH / 2)
        playerX += 8;
    if(up && PLAYER_HEIGHT / 2 < playerY)
        playerY -= 8;
    if(down && playerY < FIELD_HEIGHT - PLAYER_HEIGHT / 2)
        playerY += 8;
 
    for(let i=0; i<playerBullets.length; i++)
        playerBullets[i].Move();

    playerBullets = playerBullets.filter(_ => !_.IsDead);
}
class Enemy {
    constructor(startX, startY, moveRight, type) {
        this.CenterX = startX;
        this.CenterY = startY;
        this.MoveRight = moveRight;
        this.IsDead = false;
        this.Type = type;
        this.UpdateCount = 0;
    }
 
    Move(){
        this.UpdateCount++;
 
        if (FIELD_WIDTH < this.CenterX)
            this.MoveRight = false;
        if (0 > this.CenterX)
            this.MoveRight = true;
 
        this.CenterY++;
 
        if(this.MoveRight)
            this.CenterX += 3;
        else
            this.CenterX -= 3;
 
        if (FIELD_HEIGHT < this.CenterY)
            this.IsDead = true;
    }
 
    Draw(){
        if(!this.IsDead && this.Type == 0)
            DrawEnemy1(this.CenterX, this.CenterY);
        if(!this.IsDead && this.Type == 1)
            DrawEnemy2(this.CenterX, this.CenterY);
        if(!this.IsDead && this.Type == 2)
            DrawEnemy3(this.CenterX, this.CenterY);
    }
}

let enemies = [];
 
function CreateEmeny(){
    let type = Math.floor(Math.random() * 3);
    let isRight = Math.floor(Math.random() * 2);
 
    let y = Math.random() * 48;
 
    if(isRight)
        enemies.push(new Enemy(0,y,true, type));
    else
        enemies.push(new Enemy(FIELD_WIDTH, y, false, type));
}
class EnemyBullet {
    constructor(startX, startY, vx, vy) {
        this.CenterX = startX;
        this.CenterY = startY;
        this.VX = vx;
        this.VY = vy;
        this.IsDead = false;
    }
 
    Move(){
        this.CenterX += this.VX;
        this.CenterY += this.VY;
 
        if (this.CenterX < 0)
            this.IsDead = true;
        if (this.CenterY < 0)
            this.IsDead = true;
        if (FIELD_WIDTH < this.CenterX)
            this.IsDead = true;
        if (FIELD_HEIGHT < this.CenterY)
            this.IsDead = true;
    }
 
    Draw(){
        if(!this.IsDead)
            DrawBullet(this.CenterX, this.CenterY);
    }
}
 
let enemyBullets = [];
function EmeniesShot(){
    if(enemies.length == 0)
        return;
 
    for(let i = 0; i < enemies.length; i++){
        if(enemies[i].UpdateCount % 31 != 0)
            continue;
 
        if(Math.random() > 0.8)
            continue;
 
        let rad = Math.atan2(playerY - enemies[i].CenterY, playerX - enemies[i].CenterX);
 
        rad += Math.random() * (Math.PI / 3) - Math.PI / 6;
 
        enemyBullets.push(new EnemyBullet(enemies[i].CenterX, enemies[i].CenterY, BULLET_SPEED * Math.cos(rad), BULLET_SPEED * Math.sin(rad)));
    }
}
function UpdateEnemies(){
    for(let i = 0; i < enemies.length; i++)
        enemies[i].Move();
 
    for(let i = 0; i < enemyBullets.length; i++)
        enemyBullets[i].Move();
 
    enemies = enemies.filter(_ => !_.IsDead);
    enemyBullets = enemyBullets.filter(_ => !_.IsDead);
}
class Spark {
    constructor(startX, startY, vx, vy) {
        this.CenterX = startX;
        this.CenterY = startY;
        this.VX = vx;
        this.VY = vy;
        this.UpdateCount = 0;
        this.IsDead = false;
    }
 
    Move(){
        this.UpdateCount++;
 
        this.CenterX += this.VX;
        this.CenterY += this.VY;
 
        if (this.CenterX < 0)
            this.IsDead = true;
        if (this.CenterY < 0)
            this.IsDead = true;
        if (FIELD_WIDTH < this.CenterX)
            this.IsDead = true;
        if (FIELD_HEIGHT < this.CenterY)
            this.IsDead = true;
 
        let type = Math.floor(this.UpdateCount / 2);
 
        if(type >= 6)
            this.IsDead = true;
    }
 
    Draw(){
        let type = Math.floor(this.UpdateCount / 2);
        if(!this.IsDead)
            DrawSpark(this.CenterX, this.CenterY, type);
    }
}
 
let sparks = [];

function UpdateSparks(){
    for(let i=0; i<sparks.length; i++)
        sparks[i].Move();

    sparks = sparks.filter(_ => !_.IsDead);
}
1
2
3
4
5
6
function UpdateSparks(){
    for(let i=0; i<sparks.length; i++)
        sparks[i].Move();
 
    sparks = sparks.filter(_ => !_.IsDead);
}
let hit = new Audio('./hit.mp3');
let dead = new Audio('./dead.mp3');
 
function HitCheck(){
    if(!isPlaying)
        return;

    for(let i = 0; i < playerBullets.length; i++){
        for(let k = 0; k < enemies.length; k++){
            if(enemies[k].IsDead)
                continue;
 
            let d2 = Math.pow(enemies[k].CenterX - playerBullets[i].CenterX, 2) + Math.pow(enemies[k].CenterY - playerBullets[i].CenterY, 2);
            let r2 = Math.pow(BULLET_WIDTH / 2 + ENEMY_WIDTH / 2, 2);
 
            if(d2 < r2){
                enemies[k].IsDead = true;
                playerBullets[i].IsDead = true;
 
                for(let m = 0; m < 24; m++){
                    let rad = Math.random() * 2 * Math.PI;
                    let speed = 2 + Math.random() * 4;
                    sparks.push(new Spark(enemies[k].CenterX, enemies[k].CenterY, speed * Math.cos(rad), speed * Math.sin(rad)));
                }
                score += 10;
                hit.currentTime = 0;
                hit.play();
            }
        }
    }
    for(let i = 0; i < enemyBullets.length; i++){
        if(enemyBullets[i].IsDead)
            continue;
        let d2 = Math.pow(enemyBullets[i].CenterX - playerX, 2) + Math.pow(enemyBullets[i].CenterY - playerY, 2);
        let r2 = Math.pow(BULLET_WIDTH / 2 + PLAYER_WIDTH / 2, 2);
 
        if(d2 < r2){
            isPlaying = false;
            enemyBullets[i].IsDead = true;
 
            for(let m = 0; m < 24; m++){
                let rad = Math.random() * 2 * Math.PI;
                let speed = 2 + Math.random() * 4;
                sparks.push(new Spark(playerX, playerY, speed * Math.cos(rad), speed * Math.sin(rad)));
            }
            dead.currentTime = 0;
            dead.play();
 
            $start.style.display = 'block';
            break;
        }
    }
}
let bgm = new Audio('./bgm.mp3');
 
let updateCount = 0;
 
function Update(){
    updateCount++;
 
    UpdatePlayer();

    if(updateCount % 20 == 0 && enemies.length < 10 && Math.random() < 0.7)
        CreateEmeny();
    else if(enemies.length == 0)
        CreateEmeny();
    EmeniesShot();

    UpdateEnemies();
 
    HitCheck();
    UpdateSparks();
    Draw();
 
    if(bgm.currentTime >= 78)
        bgm.currentTime = 0;
 
    if(!isPlaying)
        bgm.pause();
}
 
setInterval(() => {
    Update();
}, 1000 / 30);
function Draw(){
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0, FIELD_WIDTH, FIELD_HEIGHT);
 
    for(let i = 0; i < enemies.length; i++)
        enemies[i].Draw();
    for(let i = 0; i < enemyBullets.length; i++)
        enemyBullets[i].Draw();
    for(let i = 0; i < playerBullets.length; i++)
        playerBullets[i].Draw();

    if(isPlaying)
        DrawPlayer(playerX, playerY);
 
    for(let i = 0; i < sparks.length; i++)
        sparks[i].Draw();
 
    DrawGameOver();
 
    DrawScore();
}
function DrawGameOver(){
    if(isPlaying)
        return;
 
    let gameover = 'GAME OVER';
    ctx.fillStyle="#fff";
    ctx.font="30px Arial";
    let x = (FIELD_WIDTH - ctx.measureText(gameover).width) / 2;
    ctx.fillText(gameover, x, 150);
}
function DrawScore(){
    let text = score.toString().padStart( 5, '0'); 
    ctx.fillStyle="#fff";
    ctx.font="20px Arial";
    ctx.textBaseline="top";
    ctx.fillText(text, 20, 10);
}
function Start(){
    enemies = [];
    playerBullets = [];
    enemyBullets = [];

    playerX = FIELD_WIDTH / 2;
    playerY = FIELD_HEIGHT * 0.85;

    score = 0;
    isPlaying = true;

    $start.style.display = 'none';

    let isRight = Math.floor(Math.random() * 2);
    let y = Math.random() * 48;
    let type = Math.floor(Math.random() * 3);
 
    if(isRight)
        enemies.push(new Enemy(0,y,true, type));
    else
        enemies.push(new Enemy(FIELD_WIDTH, y, false, type));
 
    bgm.currentTime = 0;
    bgm.play();
}