import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Splash from './src/pages/Splash'
import Home from './src/pages/Home'
import Book from './src/pages/Book'
import ViewBook from './src/pages/ViewBook'
import Coloring from './src/pages/Coloring'
import Songs from './src/pages/Songs'
import Videos from './src/pages/Videos'
import Sermonettes from './src/pages/Sermonettes'
import Favorites from './src/pages/Favorites'
import Downloads from './src/pages/Downloads'
import About from './src/pages/About'
import Terms from './src/pages/Terms'

const Stack = createNativeStackNavigator()

export default () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Splash">
                <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
                <Stack.Screen name="Book" component={Book} options={{ headerShown: false }} />
                <Stack.Screen name="ViewBook" component={ViewBook} options={{ headerShown: false }} />
                <Stack.Screen name="Coloring" component={Coloring} options={{ headerShown: false }} />
                <Stack.Screen name="Songs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="Videos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="Sermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Favorites" component={Favorites} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteBooks" component={Book} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteVideos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteSongs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteColoring" component={Coloring} options={{ headerShown: false }} />
                <Stack.Screen name="FavoriteSermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Downloads" component={Downloads} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSongs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadVideos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="About" component={About} options={{ headerShown: false }} />
                <Stack.Screen name="Terms" component={Terms} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
