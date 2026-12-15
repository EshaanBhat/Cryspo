import { createNativeStackNavigator } from "@react-navigation/native-stack"
import HomeScreen from "./src/journeys/dashboard/HomeScreen"
import { createStaticNavigation } from "@react-navigation/native";

const RootStack = createNativeStackNavigator({
    screens:{
        Home : {screen:HomeScreen,options:{headerShown:false}}
    }
})

const Root = createStaticNavigation(RootStack);

export default Root;