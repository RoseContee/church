import React from 'react'
import {
    View,
    TouchableOpacity,
    Text,
    Image
} from 'react-native'
import RadioButton from './RadioButton'
import CheckBox from './CheckBox'

import openIcon from '../../assets/images/icons/curriculum.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite2.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ page, type, selectedOne, selectedMulti, book, onPress, onOpenBook, toggleFavorite }) => {
    return (
        <TouchableOpacity
            style={[
                styles.bgActive, styles.br5, s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.pl3, s.pr2, s.py1,
                {marginBottom: c.SPACER * .1}
            ]}
            onPress={onPress}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                {
                    page !== 'list' && type === 'one' &&
                    <RadioButton checked={selectedOne == book.id} />
                }
                {
                    page !== 'list' && type === 'multiple' &&
                    <CheckBox checked={selectedMulti.includes(book.id)} />
                }
                <Text style={[s.h5, styles.fontGilroySemiBold, styles.textPrimary, s.mb0]}>
                    { book.title }
                </Text>
            </View>
            <View style={[s.flexRow, s.py1]}>
                <TouchableOpacity onPress={onOpenBook}>
                    <Image source={openIcon} style={[{width: 35, height: 35}, s.mr2]}/>
                </TouchableOpacity>
                {/* <TouchableOpacity onPress={toggleFavorite}>
                    <Image source={book.favorite ? favoritedIcon : favoritIcon} style={{width: 35, height: 35}} />
                </TouchableOpacity> */}
            </View>
        </TouchableOpacity>
    )
}