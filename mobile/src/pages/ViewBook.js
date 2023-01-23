import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Linking
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import Layouts from '../components/Layouts'

import browserIcon from '../assets/images/icons/header/browser.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        bottombarHeight = portrait ? 80 : 60
    const {path, page, url} = route.params

    const openBookInBrowser = () => {
        Linking.openURL(url)
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            onOpenBrowser={openBookInBrowser}
        >
            {
                portrait &&
                <View style={[s.flexRow, s.justifyContentEnd, s.mb2, {marginTop: -c.SPACER * 1.5}]}>
                    <ImageIcon source={browserIcon} height={38}
                        onPress={openBookInBrowser}
                    />
                </View>
                ||
                <View style={s.mt4} />
            }
            <Pdf source={{uri: `file://${path}`}}
                fitPolicy={0} spacing={3}
                style={[
                    styles.bgTransparent,
                    {height: vh100 - bottombarHeight - (portrait ? (135 + c.SPACER * 2) : (90 + c.SPACER * 1.5))}
                ]}
                ref={pdf => this.pdf = pdf}
                page={page || 1}
                //onLoadComplete={numberOfPages => {}}
                //onPageChanged={page => {}}
                //onError={error => {}}
                //onPressLink={uri => {}}
            />
        </Layouts>
    )
}