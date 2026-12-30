import { Image } from 'expo-image';
import React from 'react';
import { ImageStyle, StyleProp } from 'react-native';

const sources = {
  arrowLeft: require('../../../assets/figma/Iconly_Bold_Arrow_Left_130f26_24x24.png'),
  notification: require('../../../assets/figma/vuesax_bold_notification_24252c_24x24.png'),
  more: require('../../../assets/figma/vuesax_bulk_more_ffffff_24x24.png'),
  briefcase: require('../../../assets/figma/vuesax_bold_briefcase_f478b8_20x20.png'),
  userOctagon: require('../../../assets/figma/vuesax_bold_user_octagon_9260f4_20x20.png'),
  bookOrange: require('../../../assets/figma/vuesax_bold_book_ff9142_20x20.png'),
  bookYellow: require('../../../assets/figma/vuesax_bold_book_ffd12e_20x20.png'),
  home: require('../../../assets/figma/vuesax_bold_home_5f33e1_24x24.png'),
  homeOutline: require('../../../assets/figma/vuesax_bulk_home_5f33e1_24x24.png'),
  calendar: require('../../../assets/figma/vuesax_bold_calendar_5f33e1_24x24.png'),
  calendarOutline: require('../../../assets/figma/vuesax_bulk_calendar_5f33e1_24x24.png'),
  add: require('../../../assets/figma/vuesax_linear_add_ffffff_28x28.png'),
  document: require('../../../assets/figma/vuesax_bulk_document_text_5f33e1_24x24.png'),
  profile: require('../../../assets/figma/vuesax_bulk_profile_2user_5f33e1_24x24.png'),
  time: require('../../../assets/figma/Iconly_Bold_Time_Circle_ab94ff_14x14.png'),
} as const;

export type IconName = keyof typeof sources;

type Props = {
  name: IconName;
  size?: number;
  tintColor?: string;
  style?: StyleProp<ImageStyle>;
};

export function AppIcon({ name, size = 24, tintColor, style }: Props) {
  return (
    <Image
      source={sources[name]}
      style={[{ width: size, height: size }, style]}
      contentFit="contain"
      tintColor={tintColor}
    />
  );
}
