import React, { useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Video from 'react-native-video'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../../components/Layouts'
import SearchBox from '../../components/search/TextInput'
import SearchResultItem from '../../components/search/Video'
import SearchEmpty from '../../components/search/Empty'
import { timeFormat } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/download.png'
import prevIcon from '../../assets/images/icons/video/prev.png'
import playIcon from '../../assets/images/icons/video/play.png'
import pauseIcon from '../../assets/images/icons/video/pause.png'
import nextIcon from '../../assets/images/icons/video/next.png'
import volumnMaxIcon from '../../assets/images/icons/video/volumn-max.png'
import volumnMuteIcon from '../../assets/images/icons/video/mute.png'
import fullscreenIcon from '../../assets/images/icons/video/fullscreen.png'
import testVideo from '../../assets/media/oceans.mp4'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const PlayingScreen = () => {
    const [play, changePlayVal] = useState(true)
    const [stoped, changeStopedVal] = useState(false)
    const [muted, changeMutedVal] = useState(false)
    const [currentTime, changeCurrentTimeVal] = useState(0)
    const [duration, chnageDurationVal] = useState(0)
    const [playablePosition, changePlayablePositionVal] = useState(0)
    const [currentPosition, changeCurrentPositionVal] = useState(0)
    const [fullscreen, changeFullscreenVal] = useState(false)
    const [timeLength, changeTimeLengthVal] = useState(0)
    const [seeking, changeSeekingVal] = useState(false)

    const onLoad = e => {
        changeCurrentTimeVal(e.currentPosition)
        chnageDurationVal(e.duration)
    }

    const onProgress = e => {
        if (seeking) return
        changePlayablePositionVal(e.playableDuration / e.seekableDuration * 100)
        changeCurrentPositionVal(e.currentTime / e.seekableDuration * 100)
        changeCurrentTimeVal(e.currentTime)
        chnageDurationVal(e.seekableDuration)
    }

    const onSeek = e => {
        changeSeekingVal(false)
        changeCurrentTimeVal(e.currentTime)
    }

    const onEnd = () => {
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
        changeCurrentTimeVal(pos * duration)
    }

    const togglePlay = () => {
        if (stoped) {
            currentTime == duration && this.player.seek(0)
            changeStopedVal(false)
        }
        changePlayVal(!play)
    }

    const toggleFullscreen = () => {
        if (fullscreen) this.player.dismissFullscreenPlayer()
        else this.player.presentFullscreenPlayer()
        changeFullscreenVal(!fullscreen)
    }

    return (
        <View style={[s.mt4]}>
            <View style={[s.p3, s.pb1, styles.bgBlack]}>
                <Video style={[{width: '100%', height: 300}, styles.bgBlack]}
                    source={testVideo}
                    ref={ref => this.player = ref}
                    controls={false}
                    paused={!play} muted={muted}
                    onLoad={e => onLoad(e)}
                    onProgress={e => onProgress(e)}
                    onSeek={e => onSeek(e)}
                    onEnd={() => onEnd()}
                />
                <View style={[{height: 10}]}>
                    <View style={[{width: '100%', backgroundColor: '#a6aaad', paddingTop: 2, marginTop: 4}]}
                        onLayout={e => changeTimeLengthVal(e.nativeEvent.layout.width)}
                        onTouchEnd={e => seekTime(e)}
                    />
                    <View style={[{position: 'absolute', top: 0, width: `${playablePosition}%`, backgroundColor: 'red', paddingTop: 2, marginTop: 4}]}
                        onTouchEnd={e => seekTime(e)}
                    />
                    <View style={[{position: 'absolute', left: `${currentPosition}%`, width: 3, height: 10, backgroundColor: '#fff'}]} />
                </View>
            </View>
            <View style={[s.flexRow, s.justifyContentBetween, s.p2, s.pb3, styles.bgBlack]}>
                <View style={[s.flexRow]}>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ImageIcon source={prevIcon} height={20} onPress={() => {}} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ImageIcon source={play && pauseIcon || playIcon} height={20} onPress={() => togglePlay()} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ImageIcon source={nextIcon} height={20} onPress={() => {}} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 40, height: 20}]}>
                        <ImageIcon source={muted && volumnMuteIcon || volumnMaxIcon} height={20} onPress={() => changeMutedVal(!muted)} />
                    </View>
                    <Text style={[s.textWhite, s.small, s.ml3]}>
                        <Text>{ timeFormat(currentTime) }</Text> / <Text>{ timeFormat(duration) }</Text>
                    </Text>
                </View>
                <View style={[]}>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 40, height: 20}]}>
                        <ImageIcon source={fullscreenIcon} height={20} onPress={() => toggleFullscreen()} />
                    </View>
                </View>
            </View>
            <View style={[s.mt3]}>
                <Text style={[s.h3, s.fontWeightBold, s.textWhite]}>
                    Jesus Heals Simon's Mother-in-Law
                </Text>
                <View style={[s.flexRow, s.justifyContentBetween]}>
                    <View>
                        <Text style={[s.h6, s.fontWeightBold, styles.textActive, s.mb0]}>
                            Jesus Heals Simon's Mother-in-Law
                        </Text>
                        <Text style={[s.textWhite]}>Grade 1</Text>
                    </View>
                    <View>
                        <Text style={[s.textWhite]}>SEPTEMBER</Text>
                        <Text style={[s.textWhite]}>FIRST SUNDAY</Text>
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

    const searchVideos = keyword => {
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
            goBack={() => playing ? changePlayingVal(!playing) : navigation.goBack()}
            titleIcon={titleIcon} title={"DOWNLOADS"}
        >
            <SearchBox onPress={keyword => searchVideos(keyword)} />
            {
                playing &&
                <PlayingScreen />
                ||
                <View>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                        <Text style={[s.h4, s.fontWeightBold, s.textWhite, s.mb0]}>Download Videos</Text>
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