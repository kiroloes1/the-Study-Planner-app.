import React from 'react';
import { Text as RNText, TextProps } from 'react-native';

import { fonts } from '../../theme/typography';
import { Palette } from '../../constants/design';

type Props = TextProps & {
  weight?: 'regular' | 'semiBold';
  color?: string;
  size?: number;
  lineHeight?: number;
};

export function AppText({ weight = 'regular', color = Palette.textPrimary, size = 14, lineHeight, style, ...rest }: Props) {
  return (
    <RNText
      style={[
        {
          fontFamily: weight === 'semiBold' ? fonts.semiBold : fonts.regular,
          color,
          fontSize: size,
          lineHeight: lineHeight ?? Math.round(size * 1.25),
        },
        style,
      ]}
      {...rest}
    />
  );
}
