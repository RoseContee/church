import React from 'react'
import {
    useWindowDimensions,
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'

import titleIcon from '../assets/images/icons/header/song.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"ABOUT"}>
            <View style={[portrait ? s.my4 : s.my3]}></View>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite]}>VERSION</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>CPSSC 2.356V</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>LAST UPDATE</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>SEPTEMBER 19, 2022</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>ABOUT</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel efficitur lorem, in dapibus mi. Phasellus maximus et ante vel ultrices. Sed elementum nisi quis elit elementum, at dignissim velit sagittis. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]}>Nullam vel efficitur lorem, in dapibus mi. Phasellus maximus et ante vel ultrices. Sed elementum nisi quis elit elementum, at dignissim velit sagittis.</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel efficitur lorem, in dapibus mi. Phasellus maximus et ante vel ultrices.</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>ABOUT DEVELOPER</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>ECCENTRIC BUSINESS INTELLIGENCE</Text>
        </Layouts>
    )
}