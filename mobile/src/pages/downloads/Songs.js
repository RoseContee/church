import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Image,
    TouchableOpacity,
    Text
} from 'react-native'
import SoundPlayer from 'react-native-video'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../../components/Layouts'
import SearchBox from '../../components/search/TextInput'
import SearchResultItem from '../../components/search/Song'
import SearchEmpty from '../../components/search/Empty'

import titleIcon from '../../assets/images/icons/header/download.png'
import playBackground from '../../assets/images/icons/audio/background.png'
import shuffleIcon from '../../assets/images/icons/audio/shuffle.png'
import shuffleActiveIcon from '../../assets/images/icons/audio/shuffle-active.png'
import prevIcon from '../../assets/images/icons/audio/prev.png'
import playIcon from '../../assets/images/icons/audio/play.png'
import pauseIcon from '../../assets/images/icons/audio/pause.png'
import nextIcon from '../../assets/images/icons/audio/next.png'
import repeatIcon from '../../assets/images/icons/audio/repeat.png'
import repeatActiveIcon from '../../assets/images/icons/audio/repeat-active.png'
import repeatActiveOneIcon from '../../assets/images/icons/audio/repeat-active-one.png'
import testAudio from '../../assets/media/oceans1.mp3'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const PlayingScreen = () => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    const [play, changePlayVal] = useState(true)
    const [stoped, changeStopedVal] = useState(false)
    const [shuffle, changeShuffleVal] = useState(false)
    const [repeat, changeRepeatVal] = useState(0)
    const [currentTime, changeCurrentTimeVal] = useState(0)
    const [duration, chnageDurationVal] = useState(0)
    const [currentPosition, changeCurrentPositionVal] = useState(0)
    const [timeLength, changeTimeLengthVal] = useState(0)
    const [seeking, changeSeekingVal] = useState(false)

    const onLoad = e => {
        changeCurrentTimeVal(e.currentPosition)
        chnageDurationVal(e.duration)
    }

    const onProgress = e => {
        if (seeking) return
        changeCurrentPositionVal(e.currentTime / e.seekableDuration * 100)
        changeCurrentTimeVal(e.currentTime)
        chnageDurationVal(e.seekableDuration)
    }

    const onSeek = e => {
        changeSeekingVal(false)
        changeCurrentTimeVal(e.currentTime)
    }

    const onEnd = () => {
        if (repeat === 2) return
        changePlayVal(false)
        changeStopedVal(true)
        changeCurrentPositionVal(100)
        changeCurrentTimeVal(duration)
    }

    const seekTime = e => {
        if (timeLength === undefined) return
        changeSeekingVal(true)
        const pos = e.nativeEvent.locationX / timeLength
        changeCurrentPositionVal(pos * 100)
        this.player.seek(pos * duration)
    }

    const togglePlay = () => {
        if (stoped) {
            currentTime == duration && this.player.seek(0)
            changeStopedVal(false)
        }
        changePlayVal(!play)
    }

    return (
        <View style={[s.mt4, !portrait && [s.row, s.flexRow]]}>
            <SoundPlayer style={[s.dNone]}
                source={testAudio}
                ref={ref => this.player = ref}
                controls={false}
                paused={!play} repeat={repeat === 2}
                onLoad={e => onLoad(e)}
                onProgress={e => onProgress(e)}
                onSeek={e => onSeek(e)}
                onEnd={() => onEnd()}
            />
            <View style={[!portrait && [s.col, s.py2], s.flexRow, s.justifyContentCenter]}>
                <ImageIcon source={playBackground} width={portrait ? vw100 - c.SPACER * 1.5 * 2 : (vw100 - c.SPACER * 3 * 2) / 2 - c.SPACER * 1.5 * 2} />
            </View>
            <View style={[!portrait && [s.col, s.alignItemsCenter], s.flexRow]}>
                <View style={s.py2}>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt3]}>
                        <View>
                            <Text style={[s.h6, s.fontWeightBold, styles.textActive, s.pr2, s.mb0]}>
                                Jesus Heals Simon's Mother-in-Law
                            </Text>
                            <Text style={[s.textWhite]}>Grade 1</Text>
                        </View>
                        <View>
                            <Text style={[s.textWhite]}>SEPTEMBER</Text>
                            <Text style={[s.textWhite]}>FIRST SUNDAY</Text>
                        </View>
                    </View>
                    <Text style={[s.h3, s.fontWeightBold, s.textWhite, s.textCenter, s.mt4, s.mb3]}>
                        Jesus Heals Simon's Mother-in-Law
                    </Text>
                    <View style={[{height: 10}]}>
                        <View style={[{width: '100%', backgroundColor: '#57585a', paddingTop: 4, borderRadius: 5, marginTop: 3}]}
                            onLayout={e => changeTimeLengthVal(e.nativeEvent.layout.width)}
                            onTouchEnd={e => seekTime(e)}
                        />
                        <View style={[{position: 'absolute', top: 0, width: `${currentPosition}%`, backgroundColor: '#c8ac7a', paddingTop: 4, borderTopLeftRadius: 5, borderBottomLeftRadius: 5, marginTop: 3}]}
                            onTouchEnd={e => seekTime(e)}
                        />
                        <View style={[{position: 'absolute', left: `${currentPosition}%`, width: 10, height: 10, borderRadius: 50, backgroundColor: '#fff'}]} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, s.alignItemsCenter, s.mt3]}>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 50, height: 20}]}>
                            <TouchableOpacity style={[{width: 30, height: 20}]} onPress={() => changeShuffleVal(!shuffle)}>
                                <Image source={shuffle ? shuffleActiveIcon : shuffleIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                            <ImageIcon source={prevIcon} height={20} onPress={() => {}} />
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 70, height: 60}]}>
                            <TouchableOpacity style={[{width: 60, height: 60}]} onPress={() => togglePlay()}>
                                <Image source={play ? pauseIcon : playIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                            <ImageIcon source={nextIcon} height={20} onPress={() => {}} />
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 50, height: 20}]}>
                            <TouchableOpacity style={[{width: 40, height: 20}]} onPress={() => changeRepeatVal((repeat + 1) % 3)}>
                                <Image source={!repeat && repeatIcon || repeat === 1 && repeatActiveIcon || repeatActiveOneIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default ({ navigation, route }) => {
    const [searched, changeSearchedVal] = useState(false)
    const [results, changeResultsVal] = useState([1, 2, 3, 4])
    const [playing, changePlayingVal] = useState(false)

    const searchSongs = keyword => {
        if (!keyword) {
            changeSearchedVal(false)
            changeResultsVal([])
            return
        }
        changeSearchedVal(true)
        changeResultsVal([])
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            goBack={() => playing ? changePlayingVal(false) : navigation.goBack()}
            titleIcon={titleIcon} title={"DOWNLOADS"}
        >
            <SearchBox onPress={keyword => searchSongs(keyword)} />
            {
                playing &&
                <PlayingScreen />
                ||
                <View>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                        <Text style={[s.h4, s.fontWeightBold, s.textWhite, s.mb0]}>Download Songs</Text>
                        <Text style={[s.fontWeightBold, s.small, styles.textActive]}>(157)</Text>
                    </View>
                    {
                        (!searched || results.length) &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} route={route.name} onPlay={() => changePlayingVal(true)} />
                            )
                        }) ||
                        searched && <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}