import React, { useEffect, useRef, useState } from 'react'
import {
    useWindowDimensions,
    View,
    TextInput,
    Text
} from 'react-native'
import bookDB from '../models/book'
import yearDB from '../models/year'
import db from '../models/curriculum'
import Layouts from '../components/Layouts'
import Button from '../components/Button'
import Hr from '../components/Hr'
import Grade from '../components/curriculum/Grade'
import SearchResultItem from '../components/search/Curriculum'
import SearchEmpty from '../components/search/Empty'
import { searchCurriculum } from '../libs/utils'

import titleIcon from '../assets/images/icons/header/curriculum.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let searchingKeyword, searching, selected, offset, limit = 1000, resultsTemp, firstSearch

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const scrollRef = useRef()
    const yearRef = useRef()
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

    useEffect(() => {
        bookDB.select({category_id: 1}).then(data => setBooksVal(data))
    }, [])

    const changePage = page => {
        setPageVal(page)
    }

    const openBook = async id => {
        const book = books.find(el => el.id == id)
        if (!book) return alert('Cannot find book.')
        let number
        if (page === 'list' && index === 'curriculum') {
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

    const toggleFavorite = id => {
        const book = books.find(el => el.id == id)
        if (!book) return alert('Cannot find book.')
        bookDB.update({id: id}, {favorite: book.favorite ? 0 : 1})
        setBooksVal(books.map(el => {
            if (el.id == id) el.favorite = !el.favorite
            return el
        }))
    }

    const selectBook = id => {
        if (type === 'all') {
        } else if (type === 'one') {
            setSelectedOneVal(id)
        } else if (type === 'multiple') {
            if (selectedMulti.find(el => el === id) !== undefined) {
                setSelectedMultiVal(selectedMulti.filter(el => el !== id))
            } else {
                selectedMulti.push(id)
                setSelectedMultiVal([...selectedMulti])
            }
        }
    }

    const searchThread = async keyword => {
        if (searchingKeyword != keyword || !searching) return
        let curriculums, found = false, paragraph
        do {
            curriculums = await db.curriculums(selected, offset, limit)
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

    const searchBook = keyword => {
        if (!keyword) return
        if ((type === 'one' && !selectedOne)
            || (type === 'multiple' && !selectedMulti.length)
        ) {
            return alert('Please select book.')
        }
        offset = 0, searchingKeyword = keyword, searching = firstSearch = true
        setLoadingVal(true), setResultsVal(resultsTemp = []), setSearchedVal(false)
        if (type === 'one') selected = selectedOne
        else if (type === 'multiple') selected = selectedMulti
        else selected = books.map(el => el.id)
        setTimeout(() => searchThread(keyword), 100)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && page === 'search' && searching) {
            setLoadingVal(true)
            setTimeout(() => searchThread(searchingKeyword), 100)
        }
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'CURRICULUM'}
            loading={page == 'search' && loading} scrollRef={scrollRef} onScroll={onScroll}
            openCurriculum={page => changePage(page)}
            hideSearchBox={page === 'list'}
            placeholder={'St. Mary and Humility. Piercing or Tattooing'}
            onSubmit={searchBook}
        >
            {
                page === 'list' &&
                <View style={[
                    s.flexRow, s.alignItemsCenter,
                    portrait ? [s.justifyContentCenter, s.mt5, s.pt5] : [s.justifyContentStart, s.mt3]
                ]}>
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
                <View style={[
                    s.flexRow, s.alignItemsCenter,
                    portrait ? [s.justifyContentCenter, {marginTop: c.SPACER * 1.3}] : [s.justifyContentStart, {marginTop: -c.SPACERS[2]}]
                ]}>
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
            <View>
                <Hr style={[!portrait && s.mb2]} />
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite]}>Books</Text>
                {books.map((book, index) => {
                    return (
                        <Grade key={index} page={page} type={type}
                            selectedOne={selectedOne} selectedMulti={selectedMulti}
                            book={book}
                            onPress={() => selectBook(book.id)}
                            onOpenBook={() => openBook(book.id)}
                            toggleFavorite={() => toggleFavorite(book.id)}
                        />
                    )
                })}
            </View>
            {
                page === 'search' && (results.length || searched) &&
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
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    curriculum={result} book={books.find(el => el.id == result.book_id)}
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