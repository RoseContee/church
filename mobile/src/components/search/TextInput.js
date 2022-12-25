import React, { useState } from 'react'
import {
    View,
    TextInput,
    TouchableOpacity,
    useWindowDimensions
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'

import magnicIcon from '../../assets/images/icons/search.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'
import { useOrientation as portrait } from '../../libs/utils'

export default ({ placeholder, style, onPress }) => {
    const [keyword, setKeywordVal] = useState('')
    return (
        <View style={[style, !portrait() && {marginLeft: 'auto', width: useWindowDimensions().width / 2, marginTop: -c.SPACER * 1.5}]}>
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