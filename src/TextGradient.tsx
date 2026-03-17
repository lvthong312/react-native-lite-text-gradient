import React, { useMemo } from 'react';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

type TextGradientProps = {
  text: string;
  width?: number;
  height?: number;
  fontSize: number;
  fontWeight?: string;
  colors?: string[];
  locations?: number[];
  horizontalPadding?: number;
  widthOffset?: number;
};

const TextGradient: React.FC<TextGradientProps> = ({
  text,
  width,
  height,
  fontSize,
  fontWeight = '600',
  colors = ['#739FFF', '#A131F9'],
  locations,
  horizontalPadding,
  widthOffset = 0,
}) => {
  const gradientId = useMemo(
    () => `text-gradient-${Math.random().toString(36).slice(2)}`,
    [],
  );

  const normalizedColors =
    colors.length >= 2 ? colors : ['#739FFF', '#A131F9'];

  const hasValidLocations =
    Array.isArray(locations) && locations.length === normalizedColors.length;

  const computedOffsets = normalizedColors.map((_, index) => {
    const rawOffset = hasValidLocations
      ? (locations as number[])[index]
      : normalizedColors.length === 1
      ? 0
      : index / (normalizedColors.length - 1);

    return `${Math.max(0, Math.min(1, rawOffset)) * 100}%`;
  });

  // Auto scale: estimate svg size from text length when width/height are not provided.
  const estimatedTextWidth = Math.max(1, text.length) * fontSize * 0.55;
  const safeHorizontalPadding =
    horizontalPadding ?? Math.max(4, Math.round(fontSize * 0.2));
  const autoWidth = Math.ceil(
    estimatedTextWidth + safeHorizontalPadding * 2 + widthOffset,
  );
  const svgWidth = width ?? Math.max(1, autoWidth);
  const svgHeight = height ?? Math.ceil(fontSize * 1.6);

  return (
    <Svg width={svgWidth} height={svgHeight}>
      <Defs>
        <SvgLinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          {normalizedColors.map((color, index) => (
            <Stop
              key={`${color}-${index}`}
              offset={computedOffsets[index]}
              stopColor={color}
            />
          ))}
        </SvgLinearGradient>
      </Defs>
      <SvgText
        x="50%"
        y="74%"
        textAnchor="middle"
        fill={`url(#${gradientId})`}
        fontSize={fontSize}
        fontWeight={fontWeight}
      >
        {text}
      </SvgText>
    </Svg>
  );
};

export default TextGradient;
