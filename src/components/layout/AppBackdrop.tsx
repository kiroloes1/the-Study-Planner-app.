import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, Ellipse, G, RadialGradient, Stop } from 'react-native-svg';

import { DesignWidth } from '../../constants/design';

type Blob = {
  id: string;
  color: string;
  color2?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  alpha?: number;

};

// Decorative blurred blobs from the Figma file. Positions are in the 375pt design space.
const AUTH_BLOBS: Blob[] = [
  { id: 'a1', color: '#2555FF', x: 333, y: 232, w: 60, h: 60, alpha: 0.5 },
  { id: 'a2', color: '#46F080', color2: '#46F08A', x: -15, y: 126, w: 70, h: 70, alpha: 0.45 },
  { id: 'a3', color: '#46BDF0', color2: '#46B3F0', x: 291, y: 64, w: 58, h: 58, alpha: 0.45 },
  { id: 'a4', color: '#EDF046', color2: '#F0E946', x: 263, y: 0, w: 70, h: 70, alpha: 0.45 },
  { id: 'a5', color: '#F0B646', color2: '#F0CB46', x: 8, y: 0, w: 58, h: 58, alpha: 0.45 },
  { id: 'a6', color: '#5F33E1', x: 19, y: 674, w: 310, h: 7, alpha: 0.5 },
];

const ONBOARDING_BLOBS: Blob[] = [
  { id: 'o1', color: '#2555FF', x: 333, y: 232, w: 60, h: 60, alpha: 0.5 },
  { id: 'o2', color: '#46F080', color2: '#46F08A', x: -15, y: 126, w: 70, h: 70, alpha: 0.45 },
  { id: 'o3', color: '#46BDF0', color2: '#46B3F0', x: 76, y: 424, w: 58, h: 58, alpha: 0.45 },
  { id: 'o4', color: '#EDF046', color2: '#F0E946', x: 263, y: 0, w: 70, h: 70, alpha: 0.45 },
  { id: 'o5', color: '#F0B646', color2: '#F0CB46', x: 240, y: 767, w: 58, h: 58, alpha: 0.45 },
  { id: 'o6', color: '#5F33E1', x: 34, y: 734, w: 310, h: 7, alpha: 0.5 },
];

// "Group 1" shared by home / today's tasks / project screens (opacity 0.8 in Figma)
const APP_BLOBS: Blob[] = [
  { id: 'p1', color: '#7C46F0', x: 304, y: 218, w: 60, h: 60, alpha: 0.5 },
  { id: 'p2', color: '#46BDF0', color2: '#46B3F0', x: -58, y: 526, w: 96, h: 96, alpha: 0.45 },
  { id: 'p3', color: '#5F27FF', color2: '#CAB8FF', x: 43, y: 196, w: 74, h: 74, alpha: 0.6 },
  { id: 'p4', color: '#F0B646', color2: '#F0CB46', x: 211, y: 753, w: 58, h: 58, alpha: 0.4 },
  { id: 'p5', color: '#46F080', color2: '#46F08A', x: -45, y: -28, w: 70, h: 70, alpha: 0.45 },
  { id: 'p6', color: '#EDF046', color2: '#F0E946', x: 275, y: 317, w: 118, h: 118, alpha: 0.45 },
];

const AUTH_DOTS: { x: number; y: number; size: number; color: string }[] = [
  { x: 107, y: 19, size: 8, color: '#EAED2A' },
  { x: -5, y: 27, size: 8, color: '#FFD7E4' },
  { x: 298, y: 17, size: 8, color: '#92DEFF' },
  { x: 202, y: 92, size: 4, color: '#BE9FFF' },
  { x: 281, y: 362, size: 4, color: '#7FFCAA' },
];

const ONBOARDING_DOTS: { x: number; y: number; size: number; color: string }[] = [
  { x: 250, y: 383, size: 8, color: '#EAED2A' },
  { x: 138, y: 391, size: 8, color: '#FFD7E4' },
  { x: 252, y: 73, size: 8, color: '#92DEFF' },
  { x: 202, y: 92, size: 4, color: '#BE9FFF' },
  { x: 281, y: 362, size: 4, color: '#7FFCAA' },
  { x: 176, y: 405, size: 4, color: '#A4E7F9' },
];

export function AppBackdrop({ variant }: { variant: 'auth' | 'onboarding' | 'app' }) {
  const { width, height } = useWindowDimensions();
  const scale = width / DesignWidth;

  const blobs = variant === 'auth' ? AUTH_BLOBS : variant === 'onboarding' ? ONBOARDING_BLOBS : APP_BLOBS;
  const dots = variant === 'auth' ? AUTH_DOTS : variant === 'onboarding' ? ONBOARDING_DOTS : [];
  const groupOpacity = variant === 'app' ? 0.8 : 1;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          {blobs.map(b => {
            const a = b.alpha ?? 0.45;
            const c2 = b.color2 ?? b.color;
            return (
              <RadialGradient key={b.id} id={b.id} cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor={b.color} stopOpacity={a} />
                <Stop offset="55%" stopColor={c2} stopOpacity={a * 0.45} />
                <Stop offset="100%" stopColor={c2} stopOpacity={0} />
              </RadialGradient>
            );
          })}
        </Defs>
        <G opacity={groupOpacity}>
          {blobs.map(b => (
            <Ellipse
              key={b.id}
              cx={(b.x + b.w / 2) * scale}
              cy={(b.y + b.h / 2) * scale}
              rx={(b.w / 2) * scale}
              ry={(b.h / 2) * scale}
              fill={`url(#${b.id})`}
            />
          ))}
        </G>
      </Svg>
      {dots.map((d, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: d.x * scale,
            top: d.y * scale,
            width: d.size * scale,
            height: d.size * scale,
            borderRadius: (d.size * scale) / 2,
            backgroundColor: d.color,
          }}
        />
      ))}
    </View>
  );
}
