import React from 'react'
import {
    View,
    TouchableOpacity,
    Image,
    Text
} from 'react-native'
import RadioButton from './RadioButton'
import CheckBox from './CheckBox'

import openIcon from '../../assets/images/icons/curriculum.png'
import favoritIcon from '../../assets/images/icons/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ id, title, type, book, books, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.bgActive, styles.br5, s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.py1, s.pl3, s.pr2, s.mb1]}
            onPress={onPress}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                {type === 'one' && <RadioButton checked={book === id} />}
                {type === 'multiple' && <CheckBox checked={books.includes(id)} />}
                <Text style={[s.h5, styles.textPrimary, s.mb0]}>{ title }</Text>
            </View>
            <View style={[s.flexRow]}>
                <TouchableOpacity style={s.p2}>
                    <Image source={openIcon} style={styles.icon25} />
                </TouchableOpacity>
                <TouchableOpacity style={s.p2}>
                    <Image source={favoritIcon} style={styles.icon25} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}