import React, { useState } from 'react'
import {
    useWindowDimensions,
    Platform,
    Linking
} from 'react-native'
import Pdf from 'react-native-pdf'
import Layouts from '../components/Layouts'
import { StatusBarHeight } from '../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {path, page, url} = route.params,
        isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        statusBarHeight = StatusBarHeight()

    const [height, setHeightVal] = useState(0)

    const setScrollHeight = height => {
        if (isIOS && portrait) height -= c.SPACERS[1]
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
                style={[
                    styles.bgTransparent, {height: height},
                    isIOS && !portrait && {
                        width: vw100,
                        marginLeft: -statusBarHeight
                    }
                ]}
                page={page || 1}
            />
        </Layouts>
    )
}