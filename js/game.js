// Handles the gamestate.

// Importing the map, player, and renderer
import { createMap } from "./map.js"
import { createPlayer } from "./player.js"
import { render } from "./renderer.js"

export class Game {
    
    // Creates the map and puts the player in the middle
    constructor(width, height) {
        this.width = width
        this.height = height

        this.map = createMap(width, height)

        this.player = createPlayer(
            Math.floor(width / 2),
            Math.floor(height / 2)
        )
    }

    // Starts the game
    start() {
        this.setupInput()
        render(this)
    }


    // Moves the player with the arrow keys
    setupInput() {
        document.addEventListener("keydown", (event)=> {
            // Updated coordinate
            let newY = this.player.y
            let newX = this.player.x

            // Directions
            if (event.key === "ArrowUp") newY--
            if (event.key === "ArrowDown") newY ++
            if (event.key === "ArrowLeft") newX--
            if (event.key === "ArrowRight") newX++

            // Prevents walking through walls
            if (this.map[newY][newX] !== "#") {
                this.player.y = newY
                this.player.x = newX
            }

            // Updates the screen whenever the player moves
            render(this)
        })
    }

}