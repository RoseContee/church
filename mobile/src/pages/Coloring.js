import React, { useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchBox from '../components/search/TextInput'
import Hr from '../components/Hr'
import SearchResultItem from '../components/search/Coloring'
import SearchEmpty from '../components/search/Empty'

import titleIcon from '../assets/images/icons/header/coloring.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const [searched, changeSearchedVal] = useState(false)
    const [results, changeResultsVal] = useState([])

    const searchColoring = keyword => {
        if (!keyword) {
            //changeSearchedVal(false)
            changeResultsVal([])
            return
        }
        changeSearchedVal(true)
        changeResultsVal([
            1, 2, 3, 4
        ])
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"COLORING"}>
            <SearchBox placeholder={'What Topic Are You Looking for?'}
                onPress={keyword => searchColoring(keyword)}
            />
            {
                searched &&
                <View>
                    <Hr />
                    <Text style={[s.h4, s.fontWeightBold, s.textWhite]}>Search Results</Text>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} onPress={() => {}} />
                            )
                        }) ||
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}