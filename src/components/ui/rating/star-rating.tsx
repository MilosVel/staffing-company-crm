import { Star } from 'lucide-react';
import React, { useState } from 'react';

import { cn } from '@/utils/theme';

interface StarRatingProps extends React.HTMLAttributes<HTMLDivElement> {
  rating: number;
  size?: number;
  isDisabled?: boolean;
  isTextVisible?: boolean;
  onRatingChange?: (rating: number) => void;
  IconComponent?: React.ComponentType<{
    width?: number;
    height?: number;
    strokeWidth?: number;
    className?: string;
  }>;
}

const TOTAL_STARS = 5;

export const StarRating = ({
  rating: initialRating,
  size = 20,
  onRatingChange,
  isTextVisible = false,
  isDisabled = false,
  IconComponent = Star,
  ...props
}: StarRatingProps) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [currentRating, setCurrentRating] = useState(initialRating);

  const handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDisabled) {
      const starIndex = parseInt(
        (event.currentTarget as HTMLButtonElement).dataset.starIndex || '0',
      );
      setHoverRating(starIndex);
    }
  };

  const handleMouseLeave = () => {
    setHoverRating(null);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDisabled) {
      const starIndex = parseInt(
        (event.currentTarget as HTMLButtonElement).dataset.starIndex || '0',
      );
      setCurrentRating(starIndex);
      setHoverRating(null);
      if (onRatingChange) {
        onRatingChange(starIndex);
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;

    const starIndex = parseInt(
      (event.currentTarget as HTMLButtonElement).dataset.starIndex || '0',
    );

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setCurrentRating(starIndex);
      setHoverRating(null);
      if (onRatingChange) {
        onRatingChange(starIndex);
      }
    }
  };

  const displayRating = isDisabled
    ? initialRating
    : (hoverRating ?? currentRating);

  const fullStars = Math.floor(displayRating);

  const partialStar =
    displayRating % 1 > 0 ? (
      <PartialStar
        fillPercentage={displayRating % 1}
        size={size}
        IconComponent={IconComponent}
        className={cn('text-warning')}
        onValueChange={() => onRatingChange && onRatingChange(fullStars + 1)}
        isDisabled={isDisabled}
        starIndex={fullStars + 1}
        onKeyDown={handleKeyDown}
      />
    ) : null;

  return (
    <div
      className={cn('flex w-fit flex-col gap-2', {
        'pointer-events-none': isDisabled,
      })}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div
        className="flex items-center"
        role="radiogroup"
        aria-label="Star rating"
      >
        {[...Array(fullStars)].map((_, i) => (
          <button
            key={i}
            type="button"
            className={cn(
              'p-0 border-0 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded',
              !isDisabled ? 'cursor-pointer' : 'cursor-default',
            )}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onKeyDown={handleKeyDown}
            data-star-index={i + 1}
            disabled={isDisabled}
            aria-label={`Rate ${i + 1} star${i + 1 !== 1 ? 's' : ''}`}
            role="radio"
            aria-checked={currentRating === i + 1}
            tabIndex={isDisabled ? -1 : 0}
          >
            <IconComponent
              width={size}
              height={size}
              strokeWidth={1.5}
              className={cn('fill-current stroke-1 text-warning')}
            />
          </button>
        ))}
        {partialStar}
        {[
          ...Array(
            Math.max(0, TOTAL_STARS - fullStars - (partialStar ? 1 : 0)),
          ),
        ].map((_, i) => (
          <button
            key={i + fullStars + 1}
            type="button"
            className={cn(
              'p-0 border-0 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded',
              !isDisabled ? 'cursor-pointer' : 'cursor-default',
            )}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onKeyDown={handleKeyDown}
            data-star-index={i + fullStars + 1}
            disabled={isDisabled}
            aria-label={`Rate ${i + fullStars + 1} star${i + fullStars + 1 !== 1 ? 's' : ''}`}
            role="radio"
            aria-checked={currentRating === i + fullStars + 1}
            tabIndex={isDisabled ? -1 : 0}
          >
            <IconComponent
              width={size}
              height={size}
              strokeWidth={1.5}
              className={cn('stroke-1 text-warning')}
            />
          </button>
        ))}
      </div>
      {isTextVisible && (
        <span className="text-xs text-muted-foreground font-semibold text-center">
          Current Rating: {currentRating}
        </span>
      )}
    </div>
  );
};

type PartialStarProps = {
  fillPercentage: number;
  size: number;
  className?: string;
  IconComponent: React.ComponentType<{
    width?: number;
    height?: number;
    strokeWidth?: number;
    className?: string;
  }>;
  onValueChange?: VoidFunction;
  isDisabled?: boolean;
  starIndex: number;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
};

const PartialStar = ({
  fillPercentage,
  size,
  className,
  IconComponent,
  onValueChange,
  isDisabled,
  starIndex,
  onKeyDown,
}: PartialStarProps) => {
  return (
    <button
      type="button"
      className={cn(
        'relative inline-block p-0 border-0 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded',
        !isDisabled && 'cursor-pointer',
      )}
      onClick={() => onValueChange && onValueChange()}
      onKeyDown={onKeyDown}
      disabled={isDisabled}
      data-star-index={starIndex}
      aria-label={`Rate ${starIndex} star${starIndex !== 1 ? 's' : ''}`}
      role="radio"
      tabIndex={isDisabled ? -1 : 0}
    >
      <IconComponent
        width={size}
        height={size}
        strokeWidth={1.5}
        className={cn('fill-transparent', className)}
      />
      <div
        className="absolute top-0 overflow-hidden pointer-events-none"
        style={{
          width: `${fillPercentage * 100}%`,
        }}
      >
        <IconComponent
          width={size}
          height={size}
          strokeWidth={1.5}
          className={cn('fill-current', className)}
        />
      </div>
    </button>
  );
};
