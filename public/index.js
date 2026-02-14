// console.log(`Index.js loaded.`)

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')




let viewWidth = 0
let viewHeight = 0



function resize()
{
    /// Get the current viewport dimensions
    viewWidth = window.innerWidth
    viewHeight = window.innerHeight


    // Set the internal resolution (drawing buffer)
    // Multiply by devicePixelRatio for crisp graphics on Retina/Android screens

    const dpr = window.devicePixelRatio || 1


    canvas.width = viewWidth * dpr
    canvas.height = viewHeight * dpr



    console.log( `dpr: ${dpr}` )

    console.log(`width: ${viewWidth}`)
    console.log(`height: ${viewHeight}`)
    console.log(`canvas width: ${canvas.width}`)
    console.log(`canvas height: ${canvas.height}`)

    //Set the CSS display size
    canvas.style.width = `${viewWidth}px`
    canvas.style.height = `${viewHeight}px`

    // Scale the context so you can draw using 'logical' pixels
    ctx.setTransform( dpr, 0, 0, dpr, 0, 0 )
}

let playerX = 0
const speed = 100
function update(dt)
{
    // Movement is now consistent regardless of FPS
    playerX += speed * dt
}

let lastTime = 0


function draw(timestamp)
{
    // Calculate Delta Time (in seconds)
    // timestamp is provided by rAF in miliseconds
    const dt = (timestamp - lastTime) / 1000
    lastTime = timestamp

    playerX += 200 * dt
    if( playerX > viewWidth ) playerX = -50

    //Clear the canvas (prevents "ghosting")
    ctx.clearRect( 0, 0, viewWidth, viewHeight )
    ctx.fillStyle = '#ddd'
    ctx.fillRect( 0, 0, viewWidth, viewHeight )
    ctx.fillStyle = '#00ffcc'
    ctx.fillRect(playerX, 100, 50, 50)



    update(dt)


    // Request the next frame
    requestAnimationFrame(draw)
}



resize()
// Listen for resize and orientation changes
window.addEventListener('resize', resize)
window.addEventListener('orientationchange', resize)

// Start the loop
requestAnimationFrame(draw)