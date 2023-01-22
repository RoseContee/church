import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Splash from './src/pages/Splash'
import Home from './src/pages/Home'
import Curriculum from './src/pages/Curriculum'
import Book from './src/pages/Book'
import ViewBook from './src/pages/ViewBook'
import Coloring from './src/pages/Coloring'
import HymnsSongs from './src/pages/HymnsSongs'
import Videos from './src/pages/Videos'
import Sermonettes from './src/pages/Sermonettes'
import Downloads from './src/pages/downloads/Menu'
import DownloadSongs from './src/pages/downloads/Songs'
import DownloadVideos from './src/pages/downloads/Videos'
import DownloadSermonettes from './src/pages/downloads/Sermonettes'
import Favorites from './src/pages/favorites/Menu'
import FavoriteBooks from './src/pages/favorites/Books'
import FavoriteVideos from './src/pages/favorites/Videos'
import FavoriteSongs from './src/pages/favorites/Songs'
import FavoriteColoring from './src/pages/favorites/Coloring'
import FavoriteSermonettes from './src/pages/favorites/Sermonettes'
import About from './src/pages/About'

const Stack = createNativeStackNavigator()

export default () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Splash">
                <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
                <Stack.Screen name="Curriculum" component={Curriculum} options={{ headerShown: false }} />
                <Stack.Screen name="Book" component={Book} options={{ headerShown: false }} />
                <Stack.Screen name="ViewBook" component={ViewBook} options={{ headerShown: false }} />
                <Stack.Screen name="Coloring" component={Coloring} options={{ headerShown: false }} />
                <Stack.Screen name="HymnsSongs" component={HymnsSongs} options={{ headerShown: false }} />
                <Stack.Screen name="Videos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="Sermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Downloads" component={Downloads} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSongs" component={DownloadSongs} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadVideos" component={DownloadVideos} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSermonettes" component={DownloadSermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Favorites" component={Favorites} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteBooks" component={FavoriteBooks} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteVideos" component={FavoriteVideos} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteSongs" component={FavoriteSongs} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteColoring" component={FavoriteColoring} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteSermonettes" component={FavoriteSermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="About" component={About} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
