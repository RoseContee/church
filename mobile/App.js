import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Home from './src/pages/Home'
import Book from './src/pages/Book'
import ViewBook from './src/pages/ViewBook'
import Colouring from './src/pages/Colouring'
import Songs from './src/pages/Songs'
import Videos from './src/pages/Videos'
import Sermonettes from './src/pages/Sermonettes'
import Favourites from './src/pages/Favourites'
import Downloads from './src/pages/Downloads'
import About from './src/pages/About'
import Contact from './src/pages/Contact'
import Support from './src/pages/Support'
import Terms from './src/pages/Terms'
import Privacy from './src/pages/Privacy'
import Settings from './src/pages/Settings'

const Stack = createNativeStackNavigator()

export default () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
                <Stack.Screen name="Book" component={Book} options={{ headerShown: false }} />
                <Stack.Screen name="ViewBook" component={ViewBook} options={{ headerShown: false }} />
                <Stack.Screen name="Colouring" component={Colouring} options={{ headerShown: false }} />
                <Stack.Screen name="Songs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="Videos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="Sermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Favourites" component={Favourites} options={{ headerShown: false }} />
                <Stack.Screen name="FavouriteBooks" component={Book} options={{ headerShown: false }} />
                <Stack.Screen name="FavouriteVideos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="FavouriteSongs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="FavouriteColouring" component={Colouring} options={{ headerShown: false }} />
                <Stack.Screen name="FavouriteSermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="Downloads" component={Downloads} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSongs" component={Songs} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadVideos" component={Videos} options={{ headerShown: false }} />
                <Stack.Screen name="DownloadSermonettes" component={Sermonettes} options={{ headerShown: false }} />
                <Stack.Screen name="About" component={About} options={{ headerShown: false }} />
                <Stack.Screen name="Contact" component={Contact} options={{ headerShown: false }} />
                <Stack.Screen name="Support" component={Support} options={{ headerShown: false }} />
                <Stack.Screen name="Terms" component={Terms} options={{ headerShown: false }} />
                <Stack.Screen name="Privacy" component={Privacy} options={{ headerShown: false }} />
                <Stack.Screen name="Settings" component={Settings} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
