"""
🌻 Flores Amarillas para Alejandra 🌻
Animacion romantica con Python usando Turtle
"""

import turtle
import random
import math
import time

# --- Configuracion de pantalla ---
screen = turtle.Screen()
screen.setup(800, 700)
screen.bgcolor("#1a0a2e")
screen.title("Flores Amarillas para Alejandra")
screen.tracer(0)

# --- Utilidades ---
def create_pen(color="#FFD700", size=1):
    t = turtle.Turtle()
    t.hideturtle()
    t.speed(0)
    t.pensize(size)
    t.color(color)
    t.penup()
    return t

# --- Dibujar estrellas/destellos de fondo ---
def draw_stars(pen):
    pen.color("#FFFFFF")
    stars = []
    for _ in range(60):
        x = random.randint(-390, 390)
        y = random.randint(50, 340)
        size = random.randint(1, 3)
        pen.goto(x, y)
        pen.dot(size, random.choice(["#FFFFFF", "#FFFFAA", "#FFFF66"]))
        stars.append((x, y, size))
    return stars

# --- Dibujar el suelo/pasto ---
def draw_ground(pen):
    pen.color("#0d3b0d")
    pen.goto(-400, -120)
    pen.pendown()
    pen.begin_fill()
    pen.fillcolor("#0d3b0d")
    for x in range(-400, 401, 10):
        pen.goto(x, -120 + random.randint(-5, 10))
    pen.goto(400, -350)
    pen.goto(-400, -350)
    pen.end_fill()
    pen.penup()

    # Hierbas decorativas
    for _ in range(40):
        x = random.randint(-380, 380)
        y = random.randint(-130, -100)
        pen.goto(x, y)
        pen.pendown()
        pen.color(random.choice(["#1a5c1a", "#0d3b0d", "#2d7a2d"]))
        pen.pensize(2)
        pen.setheading(80 + random.randint(-20, 20))
        length = random.randint(10, 30)
        for i in range(length):
            pen.forward(1)
            pen.left(random.uniform(-2, 2))
        pen.penup()

# --- Dibujar un petalo ---
def draw_petal(pen, x, y, angle, petal_len, petal_width, color):
    pen.goto(x, y)
    pen.setheading(angle)
    pen.pendown()
    pen.color(color)
    pen.begin_fill()
    pen.fillcolor(color)
    # Forma de petalo con curvas
    pen.forward(petal_len)
    pen.right(60)
    for _ in range(30):
        pen.forward(petal_width / 15)
        pen.right(6)
    pen.right(60)
    pen.forward(petal_len)
    pen.right(60)
    for _ in range(30):
        pen.forward(petal_width / 15)
        pen.right(6)
    pen.end_fill()
    pen.penup()

# --- Dibujar una flor completa ---
def draw_flower(pen, x, y, size=1.0, petals=8):
    petal_len = 30 * size
    petal_width = 20 * size

    # Petalos exteriores (amarillo oscuro)
    for i in range(petals):
        angle = i * (360 / petals)
        draw_petal(pen, x, y, angle, petal_len * 1.1, petal_width * 1.1, "#DAA520")

    # Petalos principales (amarillo brillante)
    for i in range(petals):
        angle = i * (360 / petals) + (360 / petals / 2)
        draw_petal(pen, x, y, angle, petal_len, petal_width, "#FFD700")

    # Petalos internos (amarillo claro)
    for i in range(petals):
        angle = i * (360 / petals) + 10
        draw_petal(pen, x, y, angle, petal_len * 0.7, petal_width * 0.7, "#FFEC8B")

    # Centro de la flor
    pen.goto(x, y)
    pen.dot(18 * size, "#8B4513")
    pen.dot(14 * size, "#A0522D")
    pen.dot(8 * size, "#654321")

    # Puntitos en el centro
    for i in range(8):
        angle = i * 45
        cx = x + 5 * size * math.cos(math.radians(angle))
        cy = y + 5 * size * math.sin(math.radians(angle))
        pen.goto(cx, cy)
        pen.dot(2 * size, "#DAA520")

# --- Dibujar tallo con hojas ---
def draw_stem(pen, x, y_flower, y_ground, thickness=4):
    # Tallo principal con ligera curva
    pen.pensize(thickness)
    pen.color("#228B22")
    pen.goto(x, y_ground)
    pen.pendown()
    steps = 30
    for i in range(steps + 1):
        t = i / steps
        cx = x + math.sin(t * math.pi) * 8
        cy = y_ground + t * (y_flower - y_ground)
        pen.goto(cx, cy)
    pen.penup()

    # Hojas en el tallo
    mid_y = (y_flower + y_ground) / 2
    for ly, side, leaf_size in [(mid_y - 20, 1, 1.0), (mid_y + 15, -1, 0.8), (mid_y - 50, -1, 0.7)]:
        lx = x + math.sin(((ly - y_ground) / (y_flower - y_ground)) * math.pi) * 8
        pen.goto(lx, ly)
        pen.pendown()
        pen.color("#228B22")
        pen.begin_fill()
        pen.fillcolor("#2E8B2E")
        pen.setheading(90 + side * 50)
        leaf_len = 25 * leaf_size
        pen.forward(leaf_len)
        pen.right(90)
        for _ in range(18):
            pen.forward(leaf_len / 9)
            pen.right(10)
        pen.right(90)
        pen.forward(leaf_len)
        pen.end_fill()
        pen.penup()

# --- Dibujar corazon ---
def draw_heart(pen, x, y, size, color="#FF1493"):
    pen.goto(x, y)
    pen.color(color)
    pen.begin_fill()
    pen.fillcolor(color)
    pen.pendown()
    pen.setheading(140)
    pen.forward(22 * size)
    for _ in range(100):
        pen.right(2)
        pen.forward(1.2 * size)
    pen.setheading(0)
    pen.goto(x, y)
    pen.setheading(40)
    pen.forward(22 * size)
    for _ in range(100):
        pen.left(2)
        pen.forward(1.2 * size)
    pen.goto(x, y)
    pen.end_fill()
    pen.penup()

# --- Dibujar particulas brillantes ---
class Sparkle:
    def __init__(self):
        self.x = random.randint(-350, 350)
        self.y = random.randint(-100, 200)
        self.size = random.uniform(1, 4)
        self.speed_y = random.uniform(0.3, 1.5)
        self.speed_x = random.uniform(-0.3, 0.3)
        self.life = random.randint(40, 120)
        self.max_life = self.life
        self.color_choices = ["#FFD700", "#FFEC8B", "#FFF8DC", "#FFFFF0", "#FFFACD"]
        self.color = random.choice(self.color_choices)

    def update(self):
        self.y += self.speed_y
        self.x += self.speed_x
        self.life -= 1
        self.size = max(0.5, self.size * (self.life / self.max_life))
        if self.life <= 0 or self.y > 350:
            self.__init__()

    def draw(self, pen):
        pen.goto(self.x, self.y)
        pen.dot(self.size * 2, self.color)

# --- Escribir texto ---
def write_text(pen):
    # Titulo principal
    pen.goto(0, 280)
    pen.color("#FFD700")
    pen.write("Flores Amarillas", align="center",
              font=("Georgia", 28, "bold italic"))

    # Dedicatoria
    pen.goto(0, 245)
    pen.color("#FFEC8B")
    pen.write("para ti mi amor", align="center",
              font=("Georgia", 20, "italic"))

    # Nombre
    pen.goto(0, 205)
    pen.color("#FF69B4")
    pen.write("Alejandra", align="center",
              font=("Georgia", 36, "bold italic"))

    # Mensaje inferior
    pen.goto(0, -280)
    pen.color("#FFFFAA")
    pen.write("Cada flor representa lo mucho que te quiero", align="center",
              font=("Georgia", 13, "italic"))

    pen.goto(0, -305)
    pen.color("#FFB6C1")
    pen.write("Con todo mi amor...", align="center",
              font=("Georgia", 14, "bold italic"))

# --- PROGRAMA PRINCIPAL ---
def main():
    bg_pen = create_pen()
    flower_pen = create_pen()
    sparkle_pen = create_pen()
    text_pen = create_pen()

    # Fondo degradado (simulado con lineas)
    for y in range(350, -350, -2):
        ratio = (350 - y) / 700
        r = int(26 + ratio * 10)
        g = int(10 + ratio * 20)
        b = int(46 - ratio * 20)
        r = max(0, min(255, r))
        g = max(0, min(255, g))
        b = max(0, min(255, b))
        color_hex = f"#{r:02x}{g:02x}{b:02x}"
        bg_pen.pensize(3)
        bg_pen.goto(-400, y)
        bg_pen.pendown()
        bg_pen.color(color_hex)
        bg_pen.goto(400, y)
        bg_pen.penup()

    # Dibujar estrellas
    draw_stars(bg_pen)

    # Dibujar suelo
    draw_ground(bg_pen)

    # Dibujar girasoles pequenos en el fondo
    small_flowers_x = [-300, -220, -140, -50, 50, 140, 220, 300]
    for sx in small_flowers_x:
        sy = random.randint(-110, -80)
        draw_stem(flower_pen, sx, sy + 30, -140 + random.randint(-10, 0), thickness=2)
        draw_flower(flower_pen, sx, sy + 30, size=0.3, petals=8)

    # Datos de las flores principales
    flowers = [
        (-200, 50, 0.9, -140),    # Izquierda
        (-80, 100, 1.2, -130),    # Centro-izquierda
        (60, 80, 1.1, -135),      # Centro-derecha
        (180, 40, 0.85, -140),    # Derecha
        (0, 130, 1.4, -120),      # Centro (la mas grande)
    ]

    # Dibujar tallos y flores principales
    for fx, fy, fsize, gy in flowers:
        draw_stem(flower_pen, fx, fy, gy, thickness=int(4 * fsize))
        draw_flower(flower_pen, fx, fy, size=fsize, petals=10)

    # Dibujar corazones decorativos
    heart_positions = [(-320, 180), (320, 200), (-280, 100), (290, 120)]
    for hx, hy in heart_positions:
        draw_heart(flower_pen, hx, hy, random.uniform(0.3, 0.6), "#FF69B4")

    # Texto
    write_text(text_pen)

    screen.update()

    # --- Animacion de particulas ---
    sparkles = [Sparkle() for _ in range(35)]
    anim_pen = create_pen()

    frame = 0
    try:
        while True:
            anim_pen.clear()

            # Dibujar y actualizar particulas
            for s in sparkles:
                s.update()
                s.draw(anim_pen)

            # Estrellas que parpadean
            if frame % 15 == 0:
                for _ in range(3):
                    x = random.randint(-390, 390)
                    y = random.randint(100, 340)
                    anim_pen.goto(x, y)
                    anim_pen.dot(random.randint(1, 3),
                                 random.choice(["#FFFFFF", "#FFFFAA"]))

            screen.update()
            frame += 1
            time.sleep(0.03)

    except turtle.Terminator:
        pass
    except KeyboardInterrupt:
        pass

if __name__ == "__main__":
    main()
