const express = require('express');
const app = express();
app.use(express.json());

const ALLOWED_GAMES = [10161637437]; 

const MY_SCRIPT = `
    print("نظام الحماية يعمل بنجاح!")
    -- ضع هنا كود المايننج أو الوحوش الخاص بك
`;

app.post('/verify', (req, res) => {
    const { gameId, key } = req.body;
    if (key === "MY_SECRET_KEY_123" && ALLOWED_GAMES.includes(gameId)) {
        res.status(200).send(MY_SCRIPT);
    } else {
        res.status(403).send("print('Access Denied')");
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on port ' + PORT));
