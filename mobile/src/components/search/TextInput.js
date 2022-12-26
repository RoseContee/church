import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    TextInput,
    TouchableOpacity
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'

import magnicIcon from '../../assets/images/icons/search.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ placeholder, style, onPress }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    const [keyword, setKeywordVal] = useState('')

    return (
        <View style={[style, !portrait && {marginLeft: 'auto', width: vw100 / 2, marginTop: -c.SPACER * 1.5}]}>
            <TextInput style={[s.bgWhite, s.small, styles.br30, s.pl5, s.pr3]}
                placeholder={placeholder || 'Search Keyword'}
                value={keyword}
                onChange={({ nativeEvent: { text} }) => setKeywordVal(text)}
            />
            <TouchableOpacity style={[styles.absolute, s.mt3, s.ml3]} onPress={() => onPress(keyword)}>
                <ImageIcon source={magnicIcon} width={20} />
            </TouchableOpacity>
        </View>
    )
}