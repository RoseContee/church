import React, { useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../models/coloring'
import Layouts from '../components/Layouts'
import Hr from '../components/Hr'
import SearchResultItem from '../components/search/Coloring'
import SearchEmpty from '../components/search/Empty'

import titleIcon from '../assets/images/icons/header/coloring.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let resultsTemp = [], offset, limit = 10

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(false)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])

    const searchColoring = keyword => {
        if (!keyword) return
        setLoadingVal(true), setResultsVal([]), setSearchedVal(false)
        db.search(keyword).then(colorings => {
            resultsTemp = colorings, offset = 0
            if (resultsTemp.length) {
                setResultsVal(resultsTemp.slice(offset, limit))
            }
            setLoadingVal(false), setSearchedVal(true)
        })
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < resultsTemp.length) {
            setLoadingVal(true)
            setTimeout(() => {
                setResultsVal(results.concat(resultsTemp.slice(offset += limit, offset + limit)))
                setLoadingVal(false)
            }, 100)
        }
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"COLORING"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            placeholder={'What Topic Are You Looking for?'}
            onSubmit={searchColoring}
        >
            {
                (results.length || searched) &&
                <View>
                    <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mt3, {marginBottom: -c.SPACERS[1]}]}>
                        Search Results
                    </Text>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    coloring={result}
                                />
                            )
                        })
                        ||
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}