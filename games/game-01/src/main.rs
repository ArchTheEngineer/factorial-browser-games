use wasm_bindgen::prelude::*;

const PLAYER_RADIUS: f32 = 25.0;
const PLAYER_SPEED: f32 = 350.0;

#[wasm_bindgen]
pub struct Game {
    x: f32,
    y: f32,

    width: f32,
    height: f32,

    up: bool,
    down: bool,
    left: bool,
    right: bool,
}

#[wasm_bindgen]
impl Game {
    #[wasm_bindgen(constructor)]
    pub fn new(width: f32, height: f32) -> Game {
        Game {
            x: width / 2.0,
            y: height / 2.0,

            width,
            height,

            up: false,
            down: false,
            left: false,
            right: false,
        }
    }

    pub fn set_input(
        &mut self,
        up: bool,
        down: bool,
        left: bool,
        right: bool,
    ) {
        self.up = up;
        self.down = down;
        self.left = left;
        self.right = right;
    }

    pub fn update(&mut self, delta_time: f32) {
        let mut dx: f32 = 0.0;
        let mut dy: f32 = 0.0;

        if self.left {
            dx -= 1.0;
        }

        if self.right {
            dx += 1.0;
        }

        if self.up {
            dy -= 1.0;
        }

        if self.down {
            dy += 1.0;
        }

        // Normalize diagonal movement.
        let length = (dx * dx + dy * dy).sqrt();

        if length > 0.0 {
            dx /= length;
            dy /= length;

            self.x += dx * PLAYER_SPEED * delta_time;
            self.y += dy * PLAYER_SPEED * delta_time;
        }

        // Keep the player inside the game area.
        self.x = self.x.clamp(
            PLAYER_RADIUS,
            self.width - PLAYER_RADIUS,
        );

        self.y = self.y.clamp(
            PLAYER_RADIUS,
            self.height - PLAYER_RADIUS,
        );
    }

    pub fn get_x(&self) -> f32 {
        self.x
    }

    pub fn get_y(&self) -> f32 {
        self.y
    }
}