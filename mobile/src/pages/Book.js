import React, { useEffect, useRef, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import {
    useWindowDimensions,
    View,
    TextInput,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import Button from '../components/Button'
import Hr from '../components/Hr'
import Grade from '../components/curriculum/Grade'
import SearchResultItem from '../components/search/Curriculum'
import SearchEmpty from '../components/search/Empty'
import bookDB from '../models/book'
import yearDB from '../models/year'
import db from '../models/curriculum'
import { searchParagraph, searchString, isCloseToBottom } from '../libs/utils'

import curriculumIcon from '../assets/images/icons/header/curriculum.png'
import favoriteIcon from '../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let searchingKeyword, searching, selectedBook, offset = 0, limit, noMore, firstSearch,
    curriculums = [], searchedCurriulums = []

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        favoritePage = route.name == 'FavoriteBooks',
        category = route.params && route.params.category,
        titleIcon = !favoritePage ? curriculumIcon : favoriteIcon,
        title = favoritePage ? 'FAVOURITES'
            : category == 1 ? 'CURRICULUM'
            : category == 2 ? "SERVANT'S PREP"
            : category == 3 ? 'HYMNS OF PRAISE'
            : category == 4 ? 'CONTEMPORARY'
            : category == 5 ? 'CHURCH AGAPE'
            : 'SPIRITUAL SUBJECTS'
    const scrollRef = useRef(), yearRef = useRef()
    const [books, setBooksVal] = useState([])
    const [page, setPageVal] = useState('list') //list, search

    const [index, setIndexVal] = useState('cover')
    const [year, setYearVal] = useState(new Date().getFullYear().toString())

    const [loading, setLoadingVal] = useState(false)
    const [type, setTypeVal] = useState('all')
    const [selectedOne, setSelectedOneVal] = useState()
    const [selectedMulti, setSelectedMultiVal] = useState([])
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])
    const [number, setNumberVal] = useState(0)

    useEffect(() => {
        if (!favoritePage) {
            limit = 1000
			setBooksVal([])
            bookDB.select({category_id: category}).then(data => setBooksVal(data))
        } else {
            limit = 10
            setLoadingVal(true)
            db.search(null, 'favorite').then(data => {
                initSearchedResults(curriculums = data)
                setLoadingVal(false)
            })
        }
    }, [route])

    const initSearchedResults = results => {
        searchedCurriulums = results, offset = 0
        setNumberVal(searchedCurriulums.length)
        setResultsVal(searchedCurriulums.slice(offset, limit))
    }

    const openBook = async id => {
        const book = books.find(el => el.id == id)
        if (!book) return alert('Cannot find book.')
        let number
        if (category == 1 && page === 'list' && index === 'curriculum') {
            if (!year || year.length < 4) {
                alert('Please input year.')
                return yearRef.current.focus()
            }
            number = ((await yearDB.search(id, year)) || {}).page
        }
        navigation.navigate('ViewBook', {
            path: book.download,
            page: number,
            url: book.link
        })
    }

    const selectBook = id => {
        if (category == 1 && type === 'one') {
            setSelectedOneVal(id)
        } else if (category == 1 && type === 'multiple') {
            if (selectedMulti.find(el => el === id) !== undefined) {
                setSelectedMultiVal(selectedMulti.filter(el => el !== id))
            } else {
                selectedMulti.push(id)
                setSelectedMultiVal([...selectedMulti])
            }
        } else {
            openBook(id)
        }
    }

    const searchThread = async keyword => {
        if (searchingKeyword != keyword || !searching) return
        let curriculums, found = false, paragraph
        do {
            curriculums = await db.curriculums(selectedBook, offset, limit)
            offset += limit
            if (!curriculums.length) {
                noMore = true
                break
            }
            curriculums.map(item => {
                if (paragraph = searchParagraph(keyword, item.paragraph)) {
                    searchedCurriulums.push({ ...item, paragraph: paragraph })
                    found = !firstSearch || searchedCurriulums.length >= 10
                }
            })
        } while (curriculums.length && !found)
        setLoadingVal(false), setSearchedVal(true), setResultsVal(searchedCurriulums)
        if (!curriculums.length) searching = false
    }

    const searchBook = keyword => {
        if (!keyword) return
        if (category == 1
            && (
                (type === 'one' && !selectedOne)
                || (type === 'multiple' && !selectedMulti.length)
            )
        ) {
            return alert('Please select book.')
        }
        searchingKeyword = keyword, offset = 0, searching = firstSearch = true, noMore = false
        setLoadingVal(true), setResultsVal(searchedCurriulums = []), setSearchedVal(false)
        if (category == 1 && type === 'one') selectedBook = selectedOne
        else if (category == 1 && type === 'multiple') selectedBook = selectedMulti
        else selectedBook = books.map(el => el.id)
        setTimeout(() => searchThread(keyword), 100)
    }

    const searchFavoriteBook = keyword => {
        searchingKeyword = keyword, offset = 0
        initSearchedResults(curriculums.filter(el => {
            return searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedCurriulums.length)
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent)) {
            if (!favoritePage && (category != 1 || page === 'search') && searching && !noMore) {
                setLoadingVal(true)
                setTimeout(() => searchThread(searchingKeyword), 100)
            } else if (offset + limit < searchedCurriulums.length) {
                setResultsVal(results.concat(searchedCurriulums.slice(offset += limit, offset + limit)))
            }
        }
    }

    const deleteBook = id => {
        curriculums = curriculums.filter(el => el.id != id)
        searchFavoriteBook(searchingKeyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={(category != 1 || page == 'search' || favoritePage) && loading} scrollRef={scrollRef} onScroll={onScroll}
            openCurriculum={page => setPageVal(page)}
            hideSearchBox={category == 1 && page === 'list'}
            placeholder={!favoritePage ? 'St. Mary and Humility. Piercing or Tattooing' : 'What Topic Are You Looking for?'}
            onSubmit={!favoritePage && searchBook}
            onChangeText={favoritePage && searchFavoriteBook}
        >
            {
                !favoritePage && category == 1 && page === 'list' &&
                <View style={[s.flexRow, s.alignItemsCenter, portrait ? s.justifyContentCenter : s.justifyContentStart]}>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite, portrait ? [styles.fs10, s.mr1] : [s.mr2]
                    ]}>
                        Open Index Year On
                    </Text>
                    <Button style={[portrait ? [s.px2, s.mr1] : s.mr2]}
                        title={'Cover Page'}
                        active={index === 'cover'}
                        onPress={() => setIndexVal('cover')}
                    />
                    <Button style={[portrait ? [s.px2, s.mr1] : s.mr2]}
                        title={'Curriculum Page For Year'}
                        active={index === 'curriculum'}
                        onPress={() => setIndexVal('curriculum')}
                    />
                    <TextInput maxLength={4}
                        style={[
                            styles.curriculumYearInput,
                            portrait ? [{width: 40, height: 23}, styles.fs10] : [{width: 50, height: 25}, styles.fs12]
                        ]}
                        ref={yearRef} value={year}
                        onChange={({ nativeEvent: { text} }) => setYearVal(text)}
                        onPressIn={() => setIndexVal('curriculum')}
                    />
                </View>
                ||
                !favoritePage && category == 1 &&
                <View style={[s.flexRow, s.alignItemsCenter, portrait ? s.justifyContentCenter : s.justifyContentStart]}>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite, portrait ? [styles.fs13, s.mr1] : [s.mr2]
                    ]}>
                        Select Book:
                    </Text>
                    <Button style={[s.mr1]}
                        title={'All Books'}
                        active={type === 'all'}
                        onPress={() => setTypeVal('all')}
                    />
                    <Button style={[s.mr1]}
                        title={'One Book'}
                        active={type === 'one'}
                        onPress={() => setTypeVal('one')}
                    />
                    <Button
                        title={'Multiple Books'}
                        active={type === 'multiple'}
                        onPress={() => setTypeVal('multiple')}
                    />
                </View>
            }
            {
                !favoritePage &&
                <View>
                    {
                        category == 1 &&
                        <Hr style={[!portrait && s.mb2]} />
                    }
                    <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite]}>Books</Text>
                    {books.map((book, index) => {
                        return (
                            <Grade key={index} page={page} type={type}
                                selectedOne={selectedOne} selectedMulti={selectedMulti}
                                book={book}
                                onPress={() => selectBook(book.id)}
                                onOpenBook={() => openBook(book.id)}
                            />
                        )
                    })}
                </View>
            }
            {
                !favoritePage && (category != 1 || page === 'search') && searched &&
                <View onLayout={({nativeEvent: {layout: {y}}}) => {
                    if (firstSearch) {
                        firstSearch = false
                        scrollRef.current.scrollTo({x: 0, y: y, animated: true})
                    }
                }}>
                    <Hr style={[s.mt4, s.mb2]} />
                    <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]}]}>
                        Search Results
                    </Text>
                </View>
                ||
                favoritePage &&
                <View style={[s.flexRow, s.justifyContentBetween]}>
                    <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                        Favourite Books
                    </Text>
                    <Text style={[styles.fontGilroyExtraBold, s.small, styles.textActive]}>
                        ({ number })
                    </Text>
                </View>
            }
            {
                (favoritePage || ((category != 1 || page === 'search') && searched)) &&
                <View>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    curriculum={result}
                                    book={
                                        !favoritePage ?
                                            books.find(el => el.id == result.book_id)
                                        :
                                            {
                                                category_id: result.category_id,
                                                title: result.title,
                                                link: result.link,
                                                download: result.download
                                            }
                                    }
                                    deleteBook={deleteBook}
                                />
                            )
                        })
                        ||
                        (!favoritePage || searchingKeyword) &&
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}