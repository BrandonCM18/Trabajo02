// -------------------- MENU SCENE --------------------
class MenuScene extends Phaser.Scene {
    constructor() { super("MenuScene"); }

    preload() {
        this.load.image("mole", "assets/mole.png");
    }

    create() {
        // Fondo con dos tonos verdes
        let g = this.add.graphics();
        g.fillStyle(0x88cc88, 1); g.fillRect(0, 0, 800, 300);
        g.fillStyle(0x557755, 1); g.fillRect(0, 300, 800, 300);

        this.add.text(400, 150, "🕳️ APLASTA AL TOPO 🕳️ ", { fontSize: "48px", fill: "#fff" }).setOrigin(0.5);

        let playBtn = this.add.text(400, 300, "JUGAR", { fontSize: "36px", fill: "#fff" }).setOrigin(0.5).setInteractive();
        let exitBtn = this.add.text(400, 400, "SALIR", { fontSize: "36px", fill: "#fff" }).setOrigin(0.5).setInteractive();

        playBtn.on("pointerdown", () => this.scene.start("GameScene"));
        exitBtn.on("pointerdown", () => window.close());
    }
}

// -------------------- GAME SCENE --------------------
class GameScene extends Phaser.Scene {
    constructor() { super("GameScene"); }

    create() {
        // Variables
        this.score = 0;
        this.highScore = localStorage.getItem("highscore") || 0;
        this.lives = 3;
        this.timeLeft = 30;

        // Fondo con dos tonos verdes
        let g = this.add.graphics();
        g.fillStyle(0x88cc88, 1); g.fillRect(0, 0, 800, 300);
        g.fillStyle(0x557755, 1); g.fillRect(0, 300, 800, 300);

        // Dibujar agujeros (más abajo)
        this.holes = [];
        this.positions = [100, 250, 400, 550, 700];
        let holeY = 600; // coordenada vertical para los agujeros
        this.positions.forEach(x => {
            let hole = this.add.ellipse(x, holeY, 80, 40, 0x444444);
            this.holes.push(hole);
        });

        // Grupo de topos
        this.moles = this.add.group();
        this.positions.forEach(x => {
            let mole = this.add.image(x, holeY + 40, "mole").setInteractive().setScale(0.3);
            mole.visible = false;
            mole.on("pointerdown", () => this.hitMole(mole));
            this.moles.add(mole);
        });

        // UI
        this.scoreText = this.add.text(16, 16, "Puntos: 0", { fontSize: "32px", fill: "#fff" });
        this.livesText = this.add.text(16, 60, "Vidas: 3", { fontSize: "28px", fill: "#fff" });
        this.timeText = this.add.text(600, 16, "Tiempo: 30", { fontSize: "28px", fill: "#fff" });

        // Aparecen topos cada 1.5s
        this.time.addEvent({ delay: 1500, callback: () => this.showMoles(), loop: true });

        // Cronómetro
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.timeLeft--;
                this.timeText.setText("Tiempo: " + this.timeLeft);
                if (this.timeLeft <= 0) this.endGame();
            },
            loop: true
        });
    }

    showMoles() {
        // 1 topo aleatorio
        let activeMoles = Phaser.Utils.Array.Shuffle(this.moles.getChildren()).slice(0, 1);
        activeMoles.forEach(mole => {
            mole.visible = true;

            let startY = 540; // abajo del agujero
            let topY = 500; // alineado con el agujero
            mole.y = startY;

            this.tweens.add({
                targets: mole,
                y: topY,
                duration: 400,
                yoyo: true,
                hold: 800,
                onComplete: () => {
                    if (mole.visible) {
                        this.lives--;
                        this.livesText.setText("Vidas: " + this.lives);
                        mole.visible = false;
                        if (this.lives <= 0) this.endGame();
                    }
                }
            });
        });
    }

    hitMole(mole) {
        this.score++;
        this.scoreText.setText("Puntos: " + this.score);

        // Texto flotante +1
        let plusOne = this.add.text(mole.x, mole.y - 50, "+1", { fontSize: "24px", fill: "#fff" });
        this.tweens.add({ targets: plusOne, y: plusOne.y - 30, alpha: 0, duration: 800, onComplete: () => plusOne.destroy() });

        mole.visible = false;

        // Cambiar color del score según puntaje
        if (this.score >= 10) this.scoreText.setColor("#fff");
        if (this.score >= 20) this.scoreText.setColor("#fff");
        if (this.score >= 30) this.scoreText.setColor("#fff");
    }

    endGame() {
        if (this.score > this.highScore) localStorage.setItem("highscore", this.score);
        this.scene.start("GameOverScene", { score: this.score, highScore: Math.max(this.score, this.highScore) });
    }
}

// -------------------- GAME OVER SCENE --------------------
class GameOverScene extends Phaser.Scene {
    constructor() { super("GameOverScene"); }

    init(data) { this.data = data; }

    create() {
        let g = this.add.graphics();
        g.fillStyle(0x88cc88, 1); g.fillRect(0, 0, 800, 300);
        g.fillStyle(0x557755, 1); g.fillRect(0, 300, 800, 300);

        this.add.text(400, 150, "GAME OVER", { fontSize: "48px", fill: "#fff" }).setOrigin(0.5);
        this.add.text(400, 250, `Puntos: ${this.data.score}`, { fontSize: "36px", fill: "#fff" }).setOrigin(0.5);
        this.add.text(400, 300, `Máximo: ${this.data.highScore}`, { fontSize: "28px", fill: "#fff" }).setOrigin(0.5);

        let restartBtn = this.add.text(400, 400, "REINICIAR", { fontSize: "36px", fill: "#ff" }).setOrigin(0.5).setInteractive();
        let menuBtn = this.add.text(400, 500, "MENÚ", { fontSize: "36px", fill: "#fff" }).setOrigin(0.5).setInteractive();

        restartBtn.on("pointerdown", () => this.scene.start("GameScene"));
        menuBtn.on("pointerdown", () => this.scene.start("MenuScene"));
    }
}

// -------------------- CONFIGURACIÓN DEL JUEGO --------------------
let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#4488aa",
    scene: [MenuScene, GameScene, GameOverScene]
};

let game = new Phaser.Game(config);