import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import Hr from '../Hr'
import db from '../../models/coloring'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favoriteIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite3.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, coloring, onDelete }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const favoritePage = route && route.indexOf('Favorite') === 0
    const [favorite, setFavoriteVal] = useState(!!coloring.favorite)

    const openBook = () => {
        navigation.navigate('ViewBook', {
            path: coloring.download,
            page: coloring.page,
            url: coloring.link
        })
    }

    const toggleFavorite = () => {
        db.update({id: coloring.id}, {favorite: favorite ? 0 : 1})
            .then(() => setFavoriteVal(!favorite))
    }

    const removeColoring = () => {
        db.update({id: coloring.id}, {favorite: 0})
            .then(() => onDelete(coloring.id))
    }

    return (
        <View>
            <Hr />
            <View style={[s.row, s.pl2]}>
                <TouchableOpacity style={[s.col2, s.justifyContentCenter, s.alignItemsCenter]}
                    onPress={openBook}
                >
                    <Pdf source={{uri: coloring.download}}
                        fitPolicy={0} enablePaging={true}
                        style={[
                            styles.bgTransparent,
                            {width: vw100 / 11 * 2 - (portrait ? 0 : c.SPACER), height: (vw100 / 11 * 2 - (portrait ? 0 : c.SPACER)) * 1.4},
                            styles.colorBorder
                        ]}
                        page={coloring.page}
                    />
                </TouchableOpacity>
                <View style={[s.col6, s.dFlex, s.flexColumn]}>
                    <Text style={[portrait ? [s.h5, {lineHeight: 17}] : s.h2, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}
                        onPress={openBook}
                    >
                        { coloring.lesson }
                    </Text>
                    <Text style={[portrait ? styles.fs10: styles.fs20, styles.fontGilroySemiBold, s.textWhite]}>
                        { coloring.book }
                    </Text>
                    <Text style={[portrait ? styles.fs12 : styles.fs24, styles.fontGilroySemiBold, s.textWhite, s.mtAuto]}>
                        { coloring.chapter }
                    </Text>
                    <Text style={[portrait ? styles.fs12 : styles.fs24, styles.fontGilroySemiBold, s.textWhite]}>
                        { coloring.section }
                    </Text>
                </View>
                <View style={[s.col3, s.dFlex, s.flexColumn]}>
                    <View style={[s.flexRow, s.justifyContentEnd]}>
                        <ScalableImage source={openIcon} height={35} style={[s.mr2]}
                            onPress={openBook}
                        />
                        {
                            favoritePage &&
                            <ScalableImage source={trashIcon} height={35}
                                onPress={removeColoring}
                            />
                            ||
                            <TouchableOpacity onPress={toggleFavorite}>
                                <Image source={favorite ? favoritedIcon : favoriteIcon} style={{width: 35, height: 35}} />
                            </TouchableOpacity>
                        }
                    </View>
                    <Text style={[portrait ? styles.fs12 : styles.fs20, styles.fontGilroySemiBold, s.textWhite, styles.textRight, s.mtAuto]}>
                        Page#: { coloring.real_page }
                    </Text>
                </View>
            </View>
        </View>
    )
}