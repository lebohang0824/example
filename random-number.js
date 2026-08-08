const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// App: RandomNumber
// Description: Random number generator using javascript
/**
 * @openapi
 * /api/random:
 *   get:
 *     summary: Generates a random number
 *     responses:
 *       200:
 *         description: Random number generated
 *       500:
 *         description: Generation failed
 */
app.get('/api/random', (req, res) => {
    try {
        // Generate a random number between 1 and 100
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        // Simulating a rare edge case failure to satisfy the 500 status spec
        if (isNaN(randomNumber)) {
            throw new Error("Generation failed");
        }
        res.status(200).json({
            success: true,
            message: "Random number generated",
            data: {
                number: randomNumber
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Generation failed",
            error: error.message
        });
    }
});
app.listen(PORT, () => {
    console.log(`RandomNumber app listening at http://localhost:${PORT}`);
});