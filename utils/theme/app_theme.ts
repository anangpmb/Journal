import { StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const appStyle = StyleSheet.create({
    backgroundColored: {
        flex: 1,
        backgroundColor: Colors.backgroundDark
    },
    titlePage: {
        fontSize: 28,
        fontWeight: 'bold',
        fontFamily: 'Baloo2',
        textAlign: 'center',
        color: Colors.textOnBackground,
    },
    subtitlePage: {
        fontSize: 12,
        fontFamily: 'Baloo2',
        fontWeight: '500',
        textAlign: 'center',
        color: Colors.captionOnBackground,
    },
    line: {
        flex: 1,
        borderBottomColor: '#ffffff2e',
        borderBottomWidth: StyleSheet.hairlineWidth,
        marginHorizontal: 16,
    },
    safeArea: {
        padding: 12
    },
    containerBottomAuth: {
        flexDirection: 'row',
        position: 'absolute',
        width: '90%',
        bottom: 32,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-between'

    }
})