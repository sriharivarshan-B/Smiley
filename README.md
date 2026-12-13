# Ex07 Smiley Drawing using HTML5 Canvas
## Date:
5-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Drawing App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Drawing App</h1>
  <div class="toolbar">
    <div class="group">
      <button data-tool="pencil" class="active">✏️ Pencil</button>
      <button data-tool="line">╱ Line</button>
      <button data-tool="rectangle">▭ Rectangle</button>
      <button data-tool="circle">◯ Circle</button>
      <button data-tool="eraser">🧽 Erase</button>
    </div>
    <label>Color <input type="color" id="color" value="#6d28d9"></label>
    <label>Width <input type="range" id="width" min="1" max="40" value="5"> <span id="widthValue">5</span></label>
    <button id="clear">🗑 Clear Canvas</button>
  </div>
  <canvas id="canvas" width="1000" height="560">Your browser does not support canvas.</canvas>
  <footer>Designed by SRIHARIVARSHAN</footer>
  <script src="script.js"></script>
</body>
</html>

```


## OUTPUT
<img width="1917" height="1078" alt="Screenshot 2026-12-13 204706" src="https://github.com/user-attachments/assets/73a75f14-cbe4-4fe7-b344-a1052b069b88" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
