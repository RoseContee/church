import React, { useState } from 'react'
import {
    Linking
} from 'react-native'
import Pdf from 'react-native-pdf'
import Layouts from '../components/Layouts'

import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {path, page, url} = route.params

    const [height, setHeightVal] = useState(0)

    const setScrollHeight = height => {
        setHeightVal(height)
    }

    const openBookInBrowser = () => {
        Linking.openURL(url)
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            setScrollHeight={setScrollHeight}
            onOpenBrowser={openBookInBrowser}
        >
            <Pdf source={{uri: path}}
                fitPolicy={0} spacing={3}
                style={[styles.bgTransparent, {height: height}]}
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