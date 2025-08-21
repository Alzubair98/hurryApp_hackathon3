# Missing Frames Challenge

This challenge is about analyzing a sequence of frame numbers and finding the **gaps** (missing frames), the **longest gap**, and the **total number of missing frames**.

---

## problem section

Given a **sorted list of frame numbers**, detect the missing ranges.

For example:

```js
[1, 2, 3, 5, 6, 10, 11, 16];
```

The missing frames are :

- from 4 => 4
- from 7 => 9
- from 12 => 15

so the result should be
{
gaps: [[4, 4], [7, 9], [12, 15]],
longest_gap: [12, 15],
total_missing: 8
}

## How to Run

To run tests, run the following command

1. Clone or download this project on your computer
2. Open the project in VS code.
3. Make sure you have Node.js v18 or higher installed

- check your version using this command

```bash
  node -v
```

- If it’s below 18.x, upgrade from [nodejs.org](https://nodejs.org/en/download)

4. Install dependencies (optional, only needed if you add packages later):

```bash
  npm install
```

5-Run the solution:

```bash
  npm run dev
```

6-You will see the output in the VS Code terminal, e.g.:
{
gaps: [ [ 4, 4 ], [ 7, 9 ], [ 12, 15 ] ],
longest_gap: [ 12, 15 ],
total_missing: 8
}

# Project Structure

hurryApp_hackathon3

│
├── solution.js  
├── package.json  
└── README.md

✨ Happy coding & debugging! 🎉
