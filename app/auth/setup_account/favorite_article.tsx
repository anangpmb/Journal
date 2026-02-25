import { Article, sampleArticles } from "@/model/article";
import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import MasonryList from '@react-native-seoul/masonry-list';
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import { ReactElement, useMemo, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChooseFavoriteArticle() {

    const [sampleArticle, setSampleArticle] = useState<Article[]>(sampleArticles)

    const selectArticle = (indexToUpdate: number) => {
        setSampleArticle((prevSampleArticle) =>
            prevSampleArticle.map((item, index) => {
                if (index === indexToUpdate) {
                    return { ...item, isSelected: !item.isSelected }
                }
                return item
            })
        );
    }

    return (
        <View
            style={appStyle.backgroundColored}>
            <SafeAreaView
                edges={['top', 'left', 'right']}
                style={[appStyle.safeArea, { flex: 1 }]}>

                <View style={style.topBar}>
                    <BackButton />
                    <TouchableOpacity
                        style={{
                            marginRight: 16
                        }}
                        activeOpacity={0.8}
                        onPress={() => {
                            router.push('/auth/setup_account/success')
                        }}>
                        <Text style={[appStyle.subtitlePage, {
                            fontSize: 16
                        }]}>Skip</Text>
                    </TouchableOpacity>
                </View>
                <Stagger
                    initialEnteringDelay={800}
                    stagger={500}
                    duration={500}
                    style={{ paddingHorizontal: 24 }}>
                    <Text style={appStyle.titlePage}>Choose your
                        favorite article</Text>
                    <Text style={appStyle.subtitlePage}>choose minimum one category to favorite
                        article in your home page..</Text>
                </Stagger>



                <MasonryList
                    data={sampleArticle}
                    keyExtractor={(item) => item.title}
                    numColumns={2}
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item, i }: any) => (
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => {
                                selectArticle(i)
                            }}>
                            <ArticleItem item={item as Article} index={i} />
                        </TouchableOpacity>
                    )}

                    onEndReached={() => { }}
                />



            </SafeAreaView>


            <View style={[appStyle.containerBottomAuth,
            {
                justifyContent: 'flex-end'
            }
            ]}>

                <CirclePrimaryButton
                    icon={Images.IconArrowRight}
                    onPress={() => {
                        router.push('/auth/setup_account/success')
                    }}
                />
            </View>

        </View>
    )
}



const ArticleItem = ({ item, index }: { item: Article; index: number }): ReactElement => {
    // Generate a consistent height based on index or title so it doesn't flicker on re-renders
    const itemHeight = useMemo(() => (index % 2 === 0 ? 180 : 200), [index]);
    return (
        <View style={style.containerItem}>
            <View style={{ width: '100%', }}>
                <Image
                    source={{ uri: item.image }}
                    style={[style.imageItem, { height: itemHeight }]}
                />
                <BlurView style={style.containerBlur} intensity={30} tint="dark">
                    <Text style={style.titleItem}>{item.title}</Text>
                </BlurView>

                <Image source={item.isSelected ? Images.IconCheckActive : Images.IconCheckInactive} style={style.imgCheck} />
            </View>
        </View>
    );
};

const style = StyleSheet.create({
    topBar: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: "space-between",
        alignContent: 'center',
        alignItems: "center",
        marginBottom: 16
    },
    containerItem: {
        paddingVertical: 6, // Acts as the gutter between columns
        paddingHorizontal: 4
    },
    imageItem: {
        borderRadius: 16,
        width: '100%',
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
    imgCheck: {
        position: 'absolute',
        right: 10,
        top: 10,
        width: 24,
        height: 24
    }
})