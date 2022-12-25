import React, { useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../../components/Layouts'
import SearchBox from '../../components/search/TextInput'
import CurriculumItem from '../../components/search/Curriculum'
import BookItem from '../../components/search/Book'
import SearchEmpty from '../../components/search/Empty'

import titleIcon from '../../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const SearchResultItem = ({ route }) => {
    return (
        <View>
            <CurriculumItem route={route} />
            <BookItem route={route} />
        </View>
    )
}

export default ({ navigation, route }) => {
    const [searched, changeSearchedVal] = useState(false)
    const [results, changeResultsVal] = useState([1, 2, 3, 4])

    const searchColoring = keyword => {
        if (!keyword) {
            changeSearchedVal(false)
            changeResultsVal([])
            return
        }
        changeSearchedVal(true)
        changeResultsVal([])
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVOURITES"}>
            <SearchBox placeholder={'What Topic Are You Looking for?'}
                onPress={keyword => searchColoring(keyword)}
            />
            <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                <Text style={[s.h4, s.fontWeightBold, s.textWhite, s.mb0]}>Favourite Coloring</Text>
                <Text style={[s.fontWeightBold, s.small, styles.textActive]}>(157)</Text>
            </View>
            <View>
                {
                    (!searched || results.length) &&
                    results.map((result, index) => {
                        return (
                            <SearchResultItem key={index} route={route.name} />
                        )
                    }) ||
                    searched && <SearchEmpty />
                }
            </View>
        </Layouts>
    )
}