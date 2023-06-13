import React, { useState } from 'react'
import {
    Linking
} from 'react-native'
import Pdf from 'react-native-pdf'
import Layouts from '../components/Layouts'

import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {path, page, url} = route.params
console.log(path)
    const [height, setHeightVal] = useState(0)

    const setScrollHeight = height => {
        setHeightVal(height)
    }

    const openBookInBrowser = () => {
        openURI(url)
    }

    const openURI = uri => {
        Linking.openURL(uri)
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            setScrollHeight={setScrollHeight}
            onOpenBrowser={openBookInBrowser}
        >
            <Pdf source={{uri: path}}
                fitPolicy={0} spacing={3}
                style={[styles.bgTransparent, {height: height}]}
                page={page || 1}
                onPressLink={openURI}
            />
        </Layouts>
    )
}