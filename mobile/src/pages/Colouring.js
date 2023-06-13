import React, { useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Colouring'
import SearchEmpty from '../components/search/Empty'
import store from '../store'
import db from '../models/colouring'
import { searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD, FS_STEP } from '../libs/constants'

import colouringIcon from '../assets/images/icons/header/colouring.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let colourings = [], searchedColourings = [], offset, limit = 10

export default ({ navigation, route }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        favouritePage = route.name == 'FavouriteColouring',
        titleIcon = !favouritePage ? colouringIcon : favouriteIcon,
        title = !favouritePage ? 'COLOURING' : 'FAVOURITES'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [selectedBook, setSelectedBook] = useState(null)

    useEffect(() => {
        initPage()
        return () => {
            clearPage()
        }
    }, [])

    useFocusEffect(
        React.useCallback(() => {
            initPage()
            return () => {
                clearPage()
            }
        }, [])
    )

    const initPage = () => {
        db.search(null, favouritePage && 'favourite').then(data => {
            initSearchedResults(colourings = data)
            setLoadingVal(false)
        })
    }

    const clearPage = () => {
        colourings = searchedColourings = []
        offset = 0
        setLoadingVal(true), setKeywordVal(''), setNumberVal(0), setResultsVal([])
    }

    const initSearchedResults = results => {
        searchedColourings = results, offset = 0
        setNumberVal(searchedColourings.length)
        setResultsVal(searchedColourings.slice(offset, limit))
    }

    const searchColouring = keyword => {
        setKeywordVal(keyword)
        initSearchedResults(colourings.filter(el => {
            return searchString(el.book, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedColourings.length) {
            setResultsVal(results.concat(searchedColourings.slice(offset += limit, offset + limit)))
        }
    }

    const onBack = () => {
        if (selectedBook) setSelectedBook(null)
        else navigation.goBack()
    }

    const openBook = book => {
        setSelectedBook(book)
    }

    const deleteColouring = id => {
        colourings = colourings.filter(el => el.id != id)
        searchColouring(keyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            titleIcon={titleIcon} title={title} selectedBook={selectedBook}
            loading={loading}
            onScroll={onScroll}
            hideSearchBox={favouritePage && !colourings.length}
            onBack={onBack}
            onSubmit={!favouritePage && searchColouring}
            onChangeText={favouritePage && searchColouring}
        >
            {
                !favouritePage &&
                <Text style={[
                    styles.fontGilroyExtraBold, s.textWhite,
                    {fontSize: (isSM ? 14 : isMD ? 17 : 20) + fs_step},
                    {marginBottom: -c.SPACERS[1]}
                ]}>
                    { !keyword ? 'Available Colouring' : 'Search Results'}
                </Text>
                ||
                <View style={[s.flexRow, s.flexWrap, s.justifyContentBetween, s.alignItemsCenter]}>
                    <Text style={[
                        styles.fontGilroyExtraBold, s.textWhite,
                        {fontSize: (isSM ? 14 : isMD ? 17 : 20) + fs_step},
                        s.mb0
                    ]}>
                        Favourite Colouring
                    </Text>
                    <Text style={[
                        styles.fontGilroyExtraBold, styles.textActive,
                        {fontSize: (isSM ? 10 : isMD ? 12 : 14) + fs_step}
                    ]}>
                        ({ number })
                    </Text>
                </View>
            }
            {
                results.length &&
                results.map((result, index) => {
                    return (
                        <SearchResultItem key={index} navigation={navigation} route={route.name}
                            colouring={result} onOpen={openBook} onDelete={deleteColouring}
                        />
                    )
                })
                ||
                keyword &&
                <SearchEmpty />
            }
        </Layouts>
    )
}