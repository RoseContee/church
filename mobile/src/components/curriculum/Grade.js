import React, { useState } from 'react'
import {
    View,
    TouchableOpacity,
    Text,
    Image
} from 'react-native'
import RadioButton from './RadioButton'
import CheckBox from './CheckBox'
import db from '../../models/book'
import yearDB from '../../models/year'

import openIcon from '../../assets/images/icons/curriculum.png'
import favoriteIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite2.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({
    navigation, favoritePage, book,
    page, index, year, type, selectedOne, selectedMulti,
    onWarning, onSelect, onDelete
}) => {
    const [favorite, setFavoriteVal] = useState(!!book.favorite)

    const selectBook = () => {
        if (page === 'search' && ['one', 'multiple'].includes(type)) {
            onSelect()
        } else {
            openBook()
        }
    }

    const openBook = async () => {
        let number
        if (page === 'list' && index === 'curriculum') {
            if (!year || year.length < 4) return onWarning()
            number = ((await yearDB.search(book.id, year)) || {}).page
        }
        navigation.navigate('ViewBook', {
            path: book.download,
            page: number,
            url: book.link
        })
    }

    const toggleFavorite = () => {
        db.update({id: book.id}, {favorite: favorite ? 0 : 1})
            .then(() => {
                if (!favoritePage) setFavoriteVal(!favorite)
                else onDelete()
            })
    }
    return (
        <TouchableOpacity
            style={[
                styles.bgActive, styles.br5, s.flexRow, s.alignItemsCenter, s.pl3, s.pr2, s.py1,
                {marginBottom: c.SPACER * .1}
            ]}
            onPress={selectBook}
        >
            <View style={[s.col8, s.flexRow, s.alignItemsCenter]}>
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
            <View style={[s.col2, s.flexRow, s.alignItemsCenter, s.justifyContentEnd, s.py1]}>
                <TouchableOpacity onPress={openBook}>
                    <Image source={openIcon} style={[{width: 35, height: 35}, s.mr2]}/>
                </TouchableOpacity>
                {
                    !favoritePage &&
                    <TouchableOpacity onPress={toggleFavorite}>
                        <Image source={favorite ? favoritedIcon : favoriteIcon} style={[{width: 35, height: 35}]}/>
                    </TouchableOpacity>
                    ||
                    <TouchableOpacity onPress={toggleFavorite}>
                        <Image source={trashIcon} style={[{width: 35, height: 35}]}/>
                    </TouchableOpacity>
                }
            </View>
        </TouchableOpacity>
    )
}