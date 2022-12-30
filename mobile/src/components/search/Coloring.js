import React from 'react'
import {
    useWindowDimensions,
    View,
    Text
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import Hr from '../Hr'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import trashIcon from '../../assets/images/icons/trash.png'
import colorImg from '../../assets/media/color.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const favorite = route && route.indexOf('Favorite') === 0

    return (
        <View>
            <Hr />
            <View style={[s.row, s.pl2]}>
                <View style={[s.col3, s.justifyContentCenter, s.alignItemsCenter]}>
                    {/* <ImageIcon source={colorImg} width={vw100 / 12 * 3 - (portrait ? 0 : c.SPACER)}
                        style={[styles.colorBorder]}
                    /> */}
                    <Pdf source={{uri: 'file:///storage/emulated/0/Download/Grade_1.pdf'}}
                        fitPolicy={0} enablePaging={true}
                        style={[
                            styles.bgTransparent,
                            {width: vw100 / 12 * 3 - (portrait ? 0 : c.SPACER), height: (vw100 / 12 * 3 - (portrait ? 0 : c.SPACER)) * 1.4},
                            styles.colorBorder
                        ]}
                        page={37}
                    />
                </View>
                <View style={[s.col6, s.dFlex, s.flexColumn]}>
                    <Text style={[portrait ? s.h5 : s.h2, styles.textActive, s.mb0]}>JESUS HEALS SIMON'S MOTHER-IN-LAW</Text>
                    <Text style={[portrait ? s.small : styles.fs20, s.textWhite]}>Grade 1</Text>
                    <Text style={[!portrait && styles.fs24, s.textWhite, s.mtAuto]}>SEPTEMBER</Text>
                    <Text style={[!portrait && styles.fs24, s.textWhite]}>FIRST SUNDAY</Text>
                </View>
                <View style={[s.col3, s.dFlex, s.flexColumn]}>
                    <View style={[s.flexRow, s.justifyContentEnd]}>
                        <ImageIcon source={openIcon} height={25} style={[s.mr2]} />
                        {
                            favorite &&
                            <ImageIcon source={trashIcon} height={25} />
                            ||
                            <ImageIcon source={favoritIcon} height={25} />
                        }
                    </View>
                    <Text style={[portrait ? s.small : styles.fs20, s.textWhite, styles.textRight, s.mtAuto]}>
                        Page#: <Text>100</Text>
                    </Text>
                </View>
            </View>
        </View>
    )
}