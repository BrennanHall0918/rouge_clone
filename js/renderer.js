// Super simple renderer. In terminal fashion, the entire screen will be cleared and reoutput everytime the gamestate changes.

export function render(game) {
    const display = document.getElementById("game")
    // This empty string is the screen buffer.
    let output = ""

    for (let y = 0; y < game.height; y++) {
        for (let x = 0; x < game.width; x++) {
            if (x === game.player.x && y === arguments.player.y) {
                // If the tile = the player position, then display @
                output += "@"
            } else {
                // If the tile isn't the player, then display whatever goes there.
                output += game.map[y][x]
            }
        }
        // After each row is checked and written, start a new line.
        output += "\n"
    }

    // Takes the new full string and writes it to the DOM
    display.textContent = output
}

