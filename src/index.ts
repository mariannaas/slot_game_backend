import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

type SpinResult = {
    result: string[];
    win: boolean;
    payout: number;
};

// Slot spin route
app.post("/spin", (req: Request, res: Response<SpinResult>) => {
    const symbols = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];

    // Generate 3 random symbols
    const result: string[] = [
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
    ];

    // Check win (all same)
    const win: boolean = result[0] === result[1] && result[1] === result[2];

    res.json({
        result,
        win,
        payout: win ? 100 : 0,
    });
});

app.get("/spintest", (req: Request, res: Response<any>) => {
    res.json({"hello":"hello"})
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
