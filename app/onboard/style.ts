import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        position: 'absolute',
    },
    iconApps: {
        width: 100,
        resizeMode: 'center',
        marginTop: '20%',
        position: 'absolute',
        alignSelf: 'center',

    },

    pager: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: "100%"
    },
    page: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerPageItem: {
        width: '80%',
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        bottom: 52,
    },

    containerNotch: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 52,
        width: '100%',
        height: 300,
    },

    containerBlur: {
        flex: 1,
    },

    containerContentPage: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(50px)',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 30,
        padding: 20,
    },
    titleContent: {
        fontSize: 24,
        fontWeight: "800",
        color: 'white',
        textAlign: "center",
        marginBottom: 12,
    },
    descriptionContent: {
        fontSize: 12,
        fontWeight: "500",
        color: 'white',
        textAlign: "center",
        marginBottom: 12,
    }
});

export default styles;