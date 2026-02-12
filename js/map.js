// Going for an old-school ASCII terminal kind of vibe.

export function createMap(width, height) {
    const map = []

    for(let y = 0; y < height; y++) {
        const row = []
        for (let x = 0; x < width; x++) {
            if (x === 0 || y === 0 || x === width - 1 || y === height - 1) {
                row.push("#")
            } else {
                row.push(".")
            }
        }
        map.push(row)
    }
    return map
}

// Should look something like this:
// 
//   ["#", "#", "#", "#", "#"],
//   ["#", ".", ".", ".", "#"],
//   ["#", ".", ".", ".", "#"],
//   ["#", "#", "#", "#", "#"]
// 