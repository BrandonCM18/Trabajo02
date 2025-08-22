# 🎯 Aplasta al topo – Phaser 3

## 📌 Descripción
Este proyecto es un **videojuego Aplasta al topo** desarrollado con **JavaScript** usando **Phaser 3**.  
El objetivo del juego es **golpear a los topos que aparecen de los agujeros** usando el **cursor del mouse** antes de que desaparezcan.  

El juego incluye:

- Animación de topos que “suben y bajan” de los agujeros.  
- Agujeros visibles y fondo con paleta de colores agradable.  
- Sistema de puntuación y vidas (3 vidas).  
- Cronómetro de 30 segundos.  
- Pantalla de inicio y Game Over.  
- Guardado de la puntuación máxima (`High Score`) en `localStorage`.  


## 🎮 Cómo jugar

1. Abre el archivo `index.html` en tu navegador.  
2. En el menú inicial, haz clic en **JUGAR**.  
3. Aparecerán los topos en los agujeros. Haz clic sobre ellos para sumar puntos.  
4. Cada topo que dejes escapar **resta una vida**.  
5. El juego termina cuando se acaben las vidas o cuando pase el tiempo límite (30 segundos).  
6. La pantalla de Game Over mostrará tus puntos y el máximo histórico.  


## ⚙️ Estructura del código

- `index.html`: archivo principal que carga Phaser y `game.js`.  
- `game.js`: contiene todas las escenas del juego:
  - `MenuScene`: menú inicial.  
  - `GameScene`: lógica principal del juego (tope animados, puntaje, vidas, cronómetro).  
  - `GameOverScene`: pantalla de fin de juego con puntuación final.  
- `assets/mole.png`: imagen del topo.  

### Funcionalidades destacadas:

1. **Topos animados con tweens:** suben y bajan simulando que salen de los agujeros.  
2. **Sistema de vidas y cronómetro:** controla dificultad y duración del juego.  
3. **Puntaje dinámico y High Score:** se guarda automáticamente en `localStorage`.  
4. **Fondo y agujeros con colores combinados:** todo hecho con `Graphics` de Phaser para una apariencia uniforme.  


## 📸 Capturas de pantalla

![Menú Inicial](img/MenuInicial.png)  
*Pantalla de inicio con botón JUGAR y SALIR.*

![Gameplay](img/Gameplay.png)  
*Gameplay mostrando los topos, agujeros y puntuación.*

![Game Over](img/GameOver.png)  
*Pantalla de Game Over mostrando puntos y High Score.*


## 🎥 Video del juego

[Ver video del juego funcionando](https://youtu.be/G128G5GSbUE)

## 🛠 Tecnologías usadas
- Phaser 3 – motor de juego JavaScript.
- JavaScript / HTML / CSS – base del proyecto.

## 💾 Cómo ejecutar localmente
1.	Clona el repositorio:
git clone https://github.com/BrandonCM18/Trabajo02.git

2.	Abre index.html en tu navegador (Chrome, Firefox, Edge).
3.	Juega usando el cursor del mouse.

## 📌 Autor
- Nombre: Axel Brandon Chavez Medrano
- GitHub: https://github.com/BrandonCM18
