export const GRID_SIZE = 2;
export const MIN_ICON_GAP = 2;

export function snapToGrid(value) {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
}

function floorToGrid(value) {
  return Math.floor(value / GRID_SIZE) * GRID_SIZE;
}

function ceilToGrid(value) {
  return Math.ceil(value / GRID_SIZE) * GRID_SIZE;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

export function hasCollision(position, other, geometry) {
  const { iconWidth, iconHeight } = geometry;

  return (
    position.x < other.x + iconWidth + MIN_ICON_GAP &&
    position.x + iconWidth + MIN_ICON_GAP > other.x &&
    position.y < other.y + iconHeight + MIN_ICON_GAP &&
    position.y + iconHeight + MIN_ICON_GAP > other.y
  );
}

export function isPositionValid(
  position,
  occupiedPositions,
  geometry
) {
  const {
    width,
    height,
    iconWidth,
    iconHeight
  } = geometry;

  const insideDesktop =
    position.x >= 0 &&
    position.y >= 0 &&
    position.x + iconWidth <= width &&
    position.y + iconHeight <= height;

  if (!insideDesktop) {
    return false;
  }

  return !occupiedPositions.some(other =>
    hasCollision(position, other, geometry)
  );
}

export function findValidPosition(
  requestedPosition,
  occupiedPositions,
  geometry
) {
  const {
    width,
    height,
    iconWidth,
    iconHeight
  } = geometry;

  const maxX = floorToGrid(width - iconWidth);
  const maxY = floorToGrid(height - iconHeight);

  if (maxX < 0 || maxY < 0) {
    return null;
  }

  const target = {
    x: clamp(snapToGrid(requestedPosition.x), 0, maxX),
    y: clamp(snapToGrid(requestedPosition.y), 0, maxY)
  };

  // Keep the requested position if it is valid.
  if (
    isPositionValid(target, occupiedPositions, geometry)
  ) {
    return target;
  }

  // Generate possible horizontal and vertical positions.
  const candidateX = new Set([0, maxX, target.x]);
  const candidateY = new Set([0, maxY, target.y]);

  occupiedPositions.forEach(other => {
    // Left and right of an existing icon.
    candidateX.add(
      floorToGrid(
        other.x - iconWidth - MIN_ICON_GAP
      )
    );

    candidateX.add(
      ceilToGrid(
        other.x + iconWidth + MIN_ICON_GAP
      )
    );

    // Above and below an existing icon.
    candidateY.add(
      floorToGrid(
        other.y - iconHeight - MIN_ICON_GAP
      )
    );

    candidateY.add(
      ceilToGrid(
        other.y + iconHeight + MIN_ICON_GAP
      )
    );
  });

  let bestPosition = null;
  let bestDistance = Infinity;
  let bestAxisChanges = Infinity;

  for (const x of candidateX) {
    for (const y of candidateY) {
      const candidate = { x, y };

      if (
        !isPositionValid(
          candidate,
          occupiedPositions,
          geometry
        )
      ) {
        continue;
      }

      const distance =
        (x - requestedPosition.x) ** 2 +
        (y - requestedPosition.y) ** 2;

      const axisChanges =
        Number(x !== target.x) +
        Number(y !== target.y);

      if (
        distance < bestDistance ||
        (
          distance === bestDistance &&
          axisChanges < bestAxisChanges
        )
      ) {
        bestPosition = candidate;
        bestDistance = distance;
        bestAxisChanges = axisChanges;
      }
    }
  }

  return bestPosition;
}

export function normalizeLayout(positions, geometry) {
  const validatedPositions = {};

  for (const [appId, position] of Object.entries(positions)) {
    const validPosition = findValidPosition(
      position,
      Object.values(validatedPositions),
      geometry
    );

    if (!validPosition) {
      return null;
    }

    validatedPositions[appId] = validPosition;
  }

  return validatedPositions;
}