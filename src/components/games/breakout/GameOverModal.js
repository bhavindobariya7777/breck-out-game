import React from 'react';
import './GameOverModal.css';

const GameOverModal = ({ isVisible, onRestart, score, level }) => {
  if (!isVisible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div className="game-over-icon">GameOver</div>
          <h2 className="modal-title">Game Over!</h2>
        </div>
        
        <div className="game-stats">
          <div className="stat-item">
            <div className="stat-icon">Score</div>
            <div className="stat-content">
              <span className="stat-label">Final Score</span>
              <span className="stat-value score">{score}</span>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">Level</div>
            <div className="stat-content">
              <span className="stat-label">Level Reached</span>
              <span className="stat-value level">{level}</span>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="restart-button" onClick={onRestart}>
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
