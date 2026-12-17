/** Defining interface for header
 *
 *  @var style : custom style merger for headers
 *  @function openProfile : Handle profile details menu options
 *  @function menuControl : Handle opening and closing of hamburger menu
 *  @var isMenuOpen : To toggle the visibility of the left hand menu
 */

import { StyleProp, View } from 'react-native';
import HamburgerButton from './HamburgerButton';

interface Header {
  style?: StyleProp<Partial<View>>;
  openProfile?: () => void;
  menuControl: (toggle:boolean) => void;
  isMenuOpen: boolean
}
export default function Header({ style, openProfile, menuControl,isMenuOpen}: Header) {
  return <View>{/*** left hamberger menu section */}
    <View></View>
    <HamburgerButton onPress={()=>menuControl(!isMenuOpen)}/>
  </View>;
}
