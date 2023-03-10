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
import download from '../../libs/download'
import { isSM, isMD } from '../../libs/constants'

import openIcon from '../../assets/images/icons/curriculum.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite2.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({
    navigation, favouritePage, book,
    page, index, year, type, selectedOne, selectedMulti,
    onWarning, onSelect, onDelete
}) => {
    const [favourite, setFavouriteVal] = useState(!!book.favourite)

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
        let path = book.downloaded
        if (await download.fileExists(path)) path = `file://${path}`
        else path = book.default_path
        navigation.navigate('ViewBook', {
            path: path,
            page: number,
            url: book.link
        })
    }

    const toggleFavourite = () => {
        db.update({id: book.id}, {favourite: favourite ? 0 : 1})
            .then(() => {
                if (!favouritePage) setFavouriteVal(!favourite)
                else onDelete()
            })
    }
    return (
        <TouchableOpacity
            style={[
                styles.bgActive, styles.br5, s.flexRow, s.py1,
                {marginBottom: c.SPACER * .1},
                (
                    isSM ? s.pl1
                    : isMD ? s.pl2
                    : s.pl3
                ),
                isSM ? s.pr1 : s.pr2
            ]}
            onPress={selectBook}
        >
            <View style={[
                s.col7, s.flexRow, s.alignItemsCenter, s.pl0, s.pr0
            ]}>
                {
                    page !== 'list' &&
                    <>
                        {
                            type === 'one' &&
                            <RadioButton checked={selectedOne == book.id} />
                            ||
                            type === 'multiple' &&
                            <CheckBox checked={selectedMulti.includes(book.id)} />
                        }
                    </>
                }
                <Text style={[
                    styles.fontGilroySemiBold, styles.textPrimary, s.mb0,
                    (
                        isSM ? styles.fs12
                        : isMD ? styles.fs13
                        : styles.fs17
                    )
                ]}>
                    { book.title }
                </Text>
            </View>
            <View style={[
                s.col3, s.flexRow, s.alignItemsCenter, s.justifyContentEnd, s.pl0, s.pr0
            ]}>
                <TouchableOpacity onPress={openBook}>
                    <Image source={openIcon}
                        style={[
                            {
                                width: isSM ? 20
                                    : isMD ? 27
                                    : 35,
                                height: isSM ? 20
                                    : isMD ? 27
                                    : 35
                            },
                            isSM || isMD ? s.mr1 : s.mr2
                        ]}
                    />
                </TouchableOpacity>
                {
                    !favouritePage &&
                    <TouchableOpacity onPress={toggleFavourite}>
                        <Image source={favourite ? favouritedIcon : favouriteIcon}
                            style={[{
                                width: isSM ? 20
                                    : isMD ? 27
                                    : 35,
                                height: isSM ? 20
                                    : isMD ? 27
                                    : 35
                            }]}
                        />
                    </TouchableOpacity>
                    ||
                    <TouchableOpacity onPress={toggleFavourite}>
                        <Image source={trashIcon}
                            style={[{
                                width: isSM ? 20
                                    : isMD ? 27
                                    : 35,
                                height: isSM ? 20
                                    : isMD ? 27
                                    : 35
                            }]}
                        />
                    </TouchableOpacity>
                }
            </View>
        </TouchableOpacity>
    )
}