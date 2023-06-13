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
import store from '../../store'
import db from '../../models/curriculum'
import download from '../../libs/download'
import { open_tag, close_tag } from '../../libs/utils'
import { isSM, isMD, FS_STEP } from '../../libs/constants'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite3.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, curriculum, book, deleteBook }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        favouritePage = route && route.indexOf('Favourite') === 0
    const [favourite, setFavouriteVal] = useState(!!curriculum.favourite)

    const openBook = async () => {
        let path = book.downloaded
        if (await download.fileExists(path)) path = `file://${path}`
        else path = book.default_path
        navigation.navigate('ViewBook', {
            path: path,
            page: curriculum.page,
            url: book.link
        })
    }

    const toggleFavourite = () => {
        db.update({id: curriculum.id}, {favourite: favourite ? 0 : 1})
            .then(() => setFavouriteVal(!favourite))
    }

    const removeBook = () => {
        db.update({id: curriculum.id}, {favourite: 0})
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

    let titleWidth = vw100 - (
                        isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                        : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                        : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                    ) * 2 - (
                        isSM ? 40 + c.SPACERS[1]
                        : isMD ? 54 + c.SPACERS[1]
                        : 70 + c.SPACERS[2]
                    )

    return (
        <View>
            <Hr style={[isSM && s.my2]} />
            <View style={[s.flexRow, s.justifyContentBetween, s.mb1]}>
                <Text style={[
                        styles.fontGilroyExtraBold, styles.textActive,
                        {fontSize: 17 + fs_step},
                        {width: titleWidth},
                        s.mb0
                    ]}
                    onPress={openBook}
                >
                    { (book.category_id == 1 || favouritePage) ? book.title : curriculum.chapter }
                </Text>
                <View style={[s.flexRow]}>
                    <ScalableImage source={openIcon}
                        style={[isSM || isMD ? s.mr1 : s.mr2]}
                        height={isSM ? 20 : isMD ? 27 : 35}
                        onPress={openBook}
                    />
                    {
                        favouritePage &&
                        <ScalableImage source={trashIcon}
                            height={isSM ? 20 : isMD ? 27 : 35}
                            onPress={removeBook}
                        />
                        ||
                        <TouchableOpacity onPress={toggleFavourite}>
                            <Image source={favourite ? favouritedIcon : favouriteIcon}
                                style={{
                                    width: isSM ? 20 : isMD ? 27 : 35,
                                    height: isSM ? 20 : isMD ? 27 : 35
                                }}
                            />
                        </TouchableOpacity>
                    }
                </View>
            </View>
            {
                book.category_id == 1 &&
                <View>
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite,
                            {fontSize: 14 + fs_step}
                        ]}
                        onPress={openBook}
                    >
                        Chapter: { curriculum.chapter }
                    </Text>
                    <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.mb3]}>
                        <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                {fontSize: 14 + fs_step}
                            ]}
                            onPress={openBook}
                        >
                            Section: { curriculum.section }
                        </Text>
                        <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                {fontSize: 14 + fs_step}
                            ]}
                            onPress={openBook}
                        >
                            Page#: { curriculum.real_page }
                        </Text>
                    </View>
                </View>
                ||
                <View>
                    {
                        favouritePage &&
                        <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                {fontSize: 14 + fs_step},
                                s.mb3
                            ]}
                            onPress={openBook}
                        >
                            { curriculum.chapter }
                        </Text>
                    }
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite,
                            {fontSize: 14 + fs_step},
                            s.mb3
                        ]}
                        onPress={openBook}
                    >
                        { curriculum.section }
                    </Text>
                </View>
            }
            <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: 14 + fs_step},
                ]}
                onPress={openBook}
            >
                { formatParagraph(curriculum.paragraph) }
            </Text>
            {
                book.category_id != 1 &&
                <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        {fontSize: 14 + fs_step},
                        s.mt3
                    ]}
                    onPress={openBook}
                >
                    Page#: { curriculum.real_page }
                </Text>
            }
        </View>
    )
}