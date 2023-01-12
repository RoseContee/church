import React, { useState } from 'react'
import {
    useWindowDimensions,
    View
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import Layouts from '../../components/Layouts'

import browserIcon from '../../assets/images/icons/header/browser.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const bottombarHeight = 80

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <Layouts navigation={navigation} route={route.name}>
            {
                portrait &&
                <View style={[s.flexRow, s.justifyContentEnd, s.mb2, {marginTop: -c.SPACER * 1.5}]}>
                    <ImageIcon source={browserIcon} height={28} />
                </View>
                ||
                <View style={s.mt4} />
            }
            <Pdf source={{uri: 'https://copticssc.org/public/uploads/pdfs/Grade_1.pdf'}}
                fitPolicy={0} spacing={3}
                style={[
                    styles.bgTransparent,
                    {height: vh100 - bottombarHeight - 28 - (portrait ? (70 + c.SPACER * 2) : (40 + c.SPACER * 1.5))}
                ]}
                ref={pdf => this.pdf = pdf}
                page={1}
                onLoadComplete={numberOfPages => {
                }}
                onPageChanged={page => {
                }}
                onError={error => {
                    console.log(error)
                }}
                onPressLink={uri => {
                }}
            />
        </Layouts>
    )
}