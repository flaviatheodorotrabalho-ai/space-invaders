enum ActionKind {
    Walking,
    Idle,
    Jumping
}
// ---------------- EVENTOS DE CONTROLE ----------------
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(assets.image`Projectile`, SpaceShip, 0, -100)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
info.onScore(10, function () {
    game.gameOver(true)
})
// Texto dos créditos
function Creditos () {
    scene.setBackgroundImage(assets.image`sKY2`)
    textSprite = textsprite.create("Obrigado por jogar!")
    textSprite.setPosition(80, 60)
}
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(sprite, effects.fire, 500)
    music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.InBackground)
})
// ---------------- FUNÇÕES ----------------
function Fase_1 () {
    scene.setBackgroundImage(assets.image`sKY2`)
    SpaceShip = sprites.create(assets.image`SPACE0`, SpriteKind.Player)
    controller.moveSprite(SpaceShip)
    SpaceShip.setStayInScreen(true)
    info.setLife(3)
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.zapped), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite, effects.fire, 500)
    sprites.destroy(sprite)
    info.changeScoreBy(1)
})
let Invader: Sprite = null
let textSprite: TextSprite = null
let SpaceShip: Sprite = null
let projectile: Sprite = null
// ---------------- VARIÁVEIS GLOBAIS ----------------
let EstadoDoJogo = "Menu"
// ---------------- MENU INICIAL ----------------
scene.setBackgroundImage(assets.image`sKY`)
effects.starField.startScreenEffect()
music.play(music.stringPlayable("E B C5 A B G A F ", 304), music.PlaybackMode.LoopingInBackground)
music.setVolume(44)
let Spaces = sprites.create(assets.image`SPACE`, SpriteKind.Food)
Spaces.setPosition(0, 60)
Spaces.setVelocity(90, -40)
Spaces.startEffect(effects.fire)
pause(2000)
sprites.destroy(Spaces)
let myTextSprite = fancyText.create("Space Invaders")
myTextSprite.setPosition(69, 20)
fancyText.setFont(myTextSprite, fancyText.art_deco_11)
fancyText.animateAtSpeed(myTextSprite, fancyText.TextSpeed.VerySlow, fancyText.AnimationPlayMode.UntilDone)
let myMenu = miniMenu.createMenuFromArray([miniMenu.createMenuItem("JOGAR"), miniMenu.createMenuItem("CRÉDITOS"), miniMenu.createMenuItem("SAIR")])
myMenu.setPosition(82, 62)
miniMenu.onButtonPressed(myMenu, miniMenu.Button.A, function (selection, selectedIndex) {
    if (selection == "JOGAR") {
        effects.starField.endScreenEffect()
        sprites.destroy(myTextSprite)
        miniMenu.close(myMenu)
        EstadoDoJogo = "Jogo"
        Fase_1()
    } else {
        effects.starField.endScreenEffect()
        sprites.destroy(myTextSprite)
        miniMenu.close(myMenu)
        Creditos()
    }
})
// ---------------- LOOP DE JOGO ----------------
game.onUpdateInterval(2000, function () {
    if (EstadoDoJogo == "Jogo") {
        Invader = sprites.create(assets.image`Invader`, SpriteKind.Enemy)
        Invader.setPosition(randint(0, scene.screenWidth()), 0)
        Invader.setVelocity(0, 50)
    }
})
