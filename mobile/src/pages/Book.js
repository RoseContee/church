import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import bookDB from '../models/book'
import curriculumDB from '../models/curriculum'
import Layouts from '../components/Layouts'
import SearchBox from '../components/search/TextInput'
import Hr from '../components/Hr'
import SearchResultItem from '../components/search/Curriculum'
import SearchEmpty from '../components/search/Empty'
import { searchCurriculum } from '../libs/utils'

import titleIcon from '../assets/images/icons/header/servants-prep.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let searchingKeyword, searching, offset, limit = 1000, resultsTemp, firstSearch

export default ({ navigation, route }) => {
    const { category_id } = route.params
    const scrollRef = useRef()
    const [title, setTitleVal] = useState(
        category_id == 2 ? "SERVANT'S PREP"
        : category_id == 3 ? 'HYMNS OF PRAISE'
        : category_id == 4 ? 'CONTEMPORARY'
        : category_id == 5 ? 'CHURCH AGAPE'
        : 'SPIRITUAL SUBJECTS'
    )
    const [book, setBookVal] = useState(null)
    const [loading, setLoadingVal] = useState(false)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])

    useEffect(() => {
        bookDB.first({category_id: category_id}).then(book => setBookVal(book))
    }, [])

    const openBook = async () => {
        if (!book) return alert('Cannot find book.')
        navigation.navigate('ViewBook', {
            path: book.download,
            url: book.link
        })
    }

    const searchThread = async keyword => {
        if (!book || searchingKeyword != keyword || !searching) return
        let curriculums, found = false, paragraph
        do {
            curriculums = await curriculumDB.curriculums(book.id, offset, limit)
            offset += limit
            if (!curriculums.length) break
            curriculums.map(item => {
                if (paragraph = searchCurriculum(keyword, item.paragraph)) {
                    found = true
                    resultsTemp.push({ ...item, paragraph: paragraph })
                }
            })
        } while (curriculums.length && !found)
        setLoadingVal(false)
        if (!curriculums.length) return setSearchedVal(!(searching = false))
    }

    const searchBooks = keyword => {
        if (!book) return alert('Cannot find book.')
        if (!keyword) return
        offset = 0, searchingKeyword = keyword, searching = firstSearch = true
        setLoadingVal(true), setResultsVal(resultsTemp = []), setSearchedVal(false)
        setTimeout(() => searchThread(keyword), 100)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = (nativeEvent) => { 
        if (isCloseToBottom(nativeEvent) && searching) {
            setLoadingVal(true)
            setTimeout(() => searchThread(searchingKeyword), 100)
        }
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading}
            openBook={() => openBook()}
            onScroll={nativeEvent => onScroll(nativeEvent)}
            scrollRef={scrollRef}
        >
            <SearchBox placeholder={'St. Mary and Humility. Piercing or Tattooing'}
                onSubmit={keyword => searchBooks(keyword)}
            />
            {
                (results.length || searched) &&
                <View onLayout={({nativeEvent: {layout: {y}}}) => {
                    if (firstSearch) {
                        firstSearch = false
                        scrollRef.current.scrollTo({x: 0, y: y, animated: true})
                    }
                }}>
                    <Hr />
                    <Text style={[s.h4, s.fontWeightBold, s.textWhite]}>Search Results</Text>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation}
                                    route={route.name} result={result}
                                    book={book}
                                />
                            )
                        }) ||
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}