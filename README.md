# Break Out Game

A modern, interactive Break Out game built with React and HTML5 Canvas. This classic arcade game features smooth animations, progressive difficulty levels, and a polished user interface.


## Features

- **Classic Gameplay**: Experience the timeless breakout mechanics with modern enhancements
- **Progressive Levels**: Challenge yourself with increasingly difficult levels
- **Smooth Controls**: Responsive mouse-controlled paddle movement
- **Visual Effects**: Beautiful animations and particle effects
- **Score System**: Track your progress with comprehensive scoring
- **Game Over Modal**: Modern, animated game over screen with statistics
- **Responsive Design**: Optimized for desktop and mobile devices
- **60 FPS Performance**: Smooth gameplay with optimized rendering

## Technologies Used

- **React 18**: Modern React with hooks for state management
- **JavaScript Canvas API**: Hardware-accelerated graphics rendering
- **CSS3 Animations**: Smooth transitions and visual effects
- **React Router**: Navigation and routing (for future features)
- **Sora Font**: Modern typography from Google Fonts

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to play the game

### Build for Production

```bash
npm run build
# or
yarn build
```

The build files will be created in the `build/` directory.

## How to Play

### Game Controls
- **Mouse Movement**: Move your mouse left and right to control the paddle
- **No Clicking Required**: The paddle follows your mouse cursor automatically

### Objective
1. Keep the ball in play by bouncing it off your paddle
2. Break all the bricks on the screen to advance to the next level
3. Don't let the ball fall below your paddle or you'll lose a life
4. Score points for each brick destroyed (10 points per brick)
5. Progress through increasingly challenging levels

### Game Rules
- You start with 5 lives
- Each time the ball falls below the paddle, you lose one life
- When all lives are lost, the game ends
- Bricks are arranged in different patterns for each level
- The ball speed and difficulty increase as you progress

## Project Structure

```
break-out-game/
src/
  components/
    games/
      breakout/
        Board.js              # Main game canvas and logic
        BallMovement.js       # Ball physics and movement
        Paddle.js             # Paddle component
        Brick.js              # Brick rendering and collision
        PlayerStats.js        # Score and lives display
        GameOverModal.js      # Game over modal with animations
        util/
          BrickCollision.js   # Brick collision detection
          PaddleHit.js        # Paddle-ball collision
          WallCollision.js    # Wall collision detection
          AllBroke.js         # Level completion logic
          ResetBall.js        # Ball reset functionality
    layout.js                 # Layout component with navigation
    data.js                   # Game configuration and constants
  App.js                      # Main application component
  index.js                    # Application entry point
  index.css                   # Global styles and variables
```

## Game Components

### Core Components
- **Board**: Main game canvas with rendering loop
- **BallMovement**: Handles ball physics and velocity
- **Paddle**: Mouse-controlled paddle component
- **Brick**: Individual brick rendering and state
- **GameOverModal**: Animated game over screen

### Utility Functions
- **Collision Detection**: Accurate physics for ball-object interactions
- **Level Management**: Progressive difficulty system
- **Score Tracking**: Real-time score updates
- **Game State**: Lives, levels, and game status management

## Customization

### Game Settings
Edit `src/components/data.js` to modify:
- Ball speed and size
- Paddle dimensions
- Brick colors and patterns
- Initial lives and scoring
- Level configurations

### Styling
The game uses CSS custom properties for easy theming:
```css
:root {
  --bg-clr: #0d1116;
  --bg-2-clr: #161b22;
  --txt-clr: #58a6ff;
  --primary-clr: #15223a;
  --secondary-clr: #c9d1d9;
  --border-clr: #21262d;
}
```

## Performance Optimizations

- **RequestAnimationFrame**: Smooth 60 FPS rendering
- **Efficient Collision Detection**: Optimized hit detection algorithms
- **Canvas Optimization**: Minimal redraw operations
- **React.memo**: Prevent unnecessary re-renders
- **CSS Transforms**: Hardware-accelerated animations

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Classic Break Out game concept
- React community for excellent tools and libraries
- Canvas API documentation and examples
- Open source contributors and inspirations

## Future Enhancements

- [ ] Power-ups and special bricks
- [ ] Sound effects and background music
- [ ] High score leaderboard
- [ ] Multiple game modes
- [ ] Mobile touch controls
- [ ] Level editor
- [ ] Multiplayer support

---

**Enjoy playing!** If you have any questions or suggestions, feel free to open an issue or contribute to the project.
