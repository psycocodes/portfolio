"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { Game, AUTO, Scale, Types } from "phaser";
import GameDevLoader from "./gamedev-loader";
import { loadGameDevContent } from "@/utils/gamedevData";
import { GameScene, setGameData, GAME_CONFIG } from "./gamescene";

export default function PhaserGame({ showCRTEffect = true }) {
  const gameRef = useRef<Game | null>(null);

  const [showLoader, setShowLoader] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const initializeGame = useCallback(async (isCancelled: () => boolean) => {
    try {
      const { data, imageSources } = await loadGameDevContent();
      // Unmounted while fetching (e.g. StrictMode double-mount): don't spawn a second game.
      if (isCancelled()) return;

      setGameData(data, imageSources);
      GAME_CONFIG.CRT_EFFECT = showCRTEffect;

      const config: Types.Core.GameConfig = {
        type: AUTO,
        physics: {
          default: "arcade",
          arcade: {
            gravity: { x: 0, y: GAME_CONFIG.GRAVITY },
            debug: false,
          },
        },
        scene: GameScene,
        backgroundColor: "#000000",
        scale: {
          mode: Scale.RESIZE,
          autoCenter: Scale.CENTER_BOTH,
          width: GAME_CONFIG.WORLD_WIDTH,
          height: GAME_CONFIG.WORLD_HEIGHT,
          parent: "game-container",
          resizeInterval: 16,
        },
      };

      gameRef.current = new Game(config);
      // Hide the loader only once preload + create are done, so nothing pops in.
      gameRef.current.events.once("scene-ready", () => setIsLoaded(true));
    } catch (error) {
      console.error("Error during game initialization:", error);
    }
  }, [showCRTEffect]);

  useEffect(() => {
    let cancelled = false;
    initializeGame(() => cancelled);
    return () => {
      cancelled = true;
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [initializeGame]);

  return (
    <>
      {showLoader && (
        <GameDevLoader
          isLoaded={isLoaded}
          onFadeOutComplete={() => {
            setShowLoader(false);
          }}
        />
      )}

      <div
        id="game-container"
        style={{
          width: "100vw",
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1,
          backgroundColor: "#111",
        }}
      />
    </>
  );
}
