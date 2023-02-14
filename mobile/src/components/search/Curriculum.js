import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Hr from '../Hr'
import db from '../../models/curriculum'
import { open_tag, close_tag } from '../../libs/utils'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favoriteIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite3.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, curriculum, book, deleteBook }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const favoritePage = route && route.indexOf('Favorite') === 0
    const [favorite, setFavoriteVal] = useState(!!curriculum.favorite)

    const openBook = () => {
        navigation.navigate('ViewBook', {
            path: book.download,
            page: curriculum.page,
            url: book.link
        })
    }

    const toggleFavorite = () => {
        db.update({id: curriculum.id}, {favorite: favorite ? 0 : 1})
            .then(() => setFavoriteVal(!favorite))
    }

    const removeBook = () => {
        db.update({id: curriculum.id}, {favorite: 0})
            .then(() => deleteBook(curriculum.id))
    }

    const formatParagraph = paragraph => {
        let pos = paragraph.indexOf(open_tag), word
        if (pos === -1) return paragraph
        if (pos === 0) {
            paragraph = paragraph.replace(open_tag, '')
            pos = paragraph.indexOf(close_tag)
            word = paragraph.substr(0, pos)
            paragraph = paragraph.substr(pos).replace(close_tag, '')
            return <Text><Text style={[s.bgWhite, styles.textPrimary]}>{ word }</Text>{ formatParagraph(paragraph) }</Text>
        }
        word = paragraph.substr(0, pos)
        paragraph = paragraph.substr(pos)
        return <Text>{ word }{ formatParagraph(paragraph) }</Text>
    }

    return (
        <View>
            <Hr />
            <View style={[s.flexRow, s.justifyContentBetween, s.mb1]}>
                <Text style={[
                    s.h5, styles.fontGilroyExtraBold, styles.textActive, s.mb0,
                    {width: vw100 - 70 - c.SPACERS[2] - (portrait ? c.SPACERS[4] : c.SPACERS[5]) * 2}
                ]} onPress={openBook}>
                    { (book.category_id == 1 || favoritePage) ? book.title : curriculum.chapter }
                </Text>
                <View style={[s.flexRow]}>
                    <ScalableImage source={openIcon} height={35} style={[s.mr2]}
                        onPress={openBook}
                    />
                    {
                        favoritePage &&
                        <ScalableImage source={trashIcon} height={35}
                            onPress={removeBook}
                        />
                        ||
                        <TouchableOpacity onPress={toggleFavorite}>
                            <Image source={favorite ? favoritedIcon : favoriteIcon} style={{width: 35, height: 35}} />
                        </TouchableOpacity>
                    }
                </View>
            </View>
            {
                book.category_id == 1 &&
                <View>
                    <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite]}>
                        Chapter: { curriculum.chapter }
                    </Text>
                    <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.mb3]}>
                        <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite]}>
                            Section: { curriculum.section }
                        </Text>
                        <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite]}>
                            Page#: { curriculum.real_page }
                        </Text>
                    </View>
                </View>
                ||
                <View>
                    {
                        favoritePage &&
                        <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite, s.mb3]}>
                            { curriculum.chapter }
                        </Text>
                    }
                    <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite, s.mb3]}>
                        { curriculum.section }
                    </Text>
                </View>
            }
            <Text style={[styles.fontGilroyMedium, styles.textActive]}>
                { formatParagraph(curriculum.paragraph) }
            </Text>
            {
                book.category_id != 1 &&
                <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite, s.mt3]}>
                    Page#: { curriculum.real_page }
                </Text>
            }
        </View>
    )
}