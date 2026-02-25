import { Article, sampleArticles } from "@/model/article";
import BackButton from "@/utils/components/back_button";
import PrimaryButton from "@/utils/components/primary_button";
import { Colors } from "@/utils/constants/colors";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { BlurView } from "expo-blur";
import { ReactElement, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SetupAccountSuccess() {

    const [sampleArticle, setSampleArticle] = useState<Article[]>(sampleArticles)

    return (
        <View style={[appStyle.backgroundColored]}>
            <SafeAreaView style={[appStyle.safeArea, { paddingHorizontal: 0 }]} edges={['top', 'bottom']}>
                <View>

                    <BackButton style={{marginHorizontal : 20}} />

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={[appStyle.titlePage, {
                            fontSize: 24,
                            letterSpacing: -1,
                            fontWeight: '700',
                            lineHeight: 28,
                            marginBottom: 6,
                            fontFamily: 'Baloo2-Medium'
                        }]}>You are success {'\n'}creating your account</Text>
                        <Text style={appStyle.subtitlePage}>Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit, sed do eiusmod tempor incididunt.</Text>

                        <View style={style.photoContainer}>
                            <Image
                                source={{ uri: "https://images.pexels.com/photos/15917429/pexels-photo-15917429.jpeg" }}
                                style={style.photoProfile} />
                            <View style={style.userInfoContainer}>
                                <Text style={[appStyle.titlePage, style.nameUser]}>Samuel Antonio</Text>
                                <Text style={[appStyle.subtitlePage, style.emailUser]}>samuel.antonia@gmail.com</Text>
                            </View>
                        </View>
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={1800}
                        stagger={500}
                        duration={500}>

                        <FlatList
                            data={sampleArticle}
                            keyExtractor={(item) => item.title}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            renderItem={({ item, i }: any) => (
                                <ArticleItem item={item as Article} index={i} />
                            )}
                        />
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={2300}
                        stagger={500}
                        duration={500}>


                        <PrimaryButton title="Browse home" containerStyle={style.buttonSubmit} onPress={() => {
                            
                        }} />


                    </Stagger>
                </View>
            </SafeAreaView>

        </View>
    )
}


const ArticleItem = ({ item, index }: { item: Article; index: number }): ReactElement => {
    // Generate a consistent height based on index or title so it doesn't flicker on re-renders

    return (
        <View style={style.containerItem}>
            <View>
                <Image
                    source={{ uri: item.image }}
                    style={[style.imageItem]}
                />
                <BlurView style={style.containerBlur} intensity={30} tint="dark">
                    <Text style={style.titleItem}>{item.title}</Text>
                </BlurView>
            </View>
        </View>
    );
};

const style = StyleSheet.create({
    photoContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        marginTop: 24,
    },
    photoProfile: {
        width: 124,
        height: 124,
        borderRadius: 42
    },
    userInfoContainer: {
        marginVertical: 16
    },
    nameUser: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    emailUser: {
        fontSize: 12,
        fontWeight: 'bold'
    },

    containerItem: {
        paddingVertical: 6, // Acts as the gutter between columns
        paddingHorizontal: 6
    },
    imageItem: {
        borderRadius: 16,
        height: 200,
        width: 150,
        backgroundColor: '#f0f0f0', // Placeholder color
    },
    containerBlur: {
        position: 'absolute',
        bottom: 20,
        paddingHorizontal: 16,
        paddingVertical: 4,
        overflow: 'hidden', //for using borderRadius
        borderRadius: 50,
        justifyContent: 'center',
        alignSelf: 'center'
    },
    titleItem: {
        fontWeight: 'bold',
        fontFamily: 'Baloo2',
        textAlign: 'center',
        fontSize: 18,
        color: Colors.textOnBackground
    },

    buttonSubmit: {
        marginTop: 24,
        height: 52
    }
})