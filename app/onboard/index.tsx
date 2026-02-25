import { Images } from "@/utils/constants/image";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { Image, Pressable, View } from "react-native";
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import PagerView from "react-native-pager-view";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import ContentOnboard from "./_content_onboard";
import styles from "./style";


export interface OnboardPage {
    title: string;
    description: string;
    imageState: string;
}

const pageItems: OnboardPage[] = [
    {
        title: "Get latest travel news from all countries",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et.",
        imageState: Images.ImgOnboard1,
    },
    {
        title: "Share your travel experience",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et.",
        imageState: Images.ImgOnboard2,
    },
    {
        title: "Enjoy your travel experience",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et.",
        imageState: Images.ImgOnboard3,
    }
]

export default function Onboard() {
    const pagerRef = useRef<PagerView>(null);
    const [activePage, setActivePage] = useState(0);
    const router = useRouter();

    return (
        <View style={{ flex: 1 }}>
            <View style={{ flex: 1, }}>
                <Animated.Image
                    key={pageItems[activePage].title}
                    entering={FadeIn.duration(800)}
                    exiting={FadeOut.duration(800)}
                    source={pageItems[activePage].imageState}
                    style={styles.backgroundImage} />

                <LinearGradient
                    style={{ flex: 1 }}
                    colors={['#713e0e8a', '#83250e6f']} // Specify your gradient colors
                ></LinearGradient>
            </View>

            <Image source={Images.IconAppWhite} style={styles.iconApps} />

            <PagerView ref={pagerRef} style={styles.pager} initialPage={0} onPageSelected={(event) => {
                setActivePage(event.nativeEvent.position);
            }}>
                {pageItems.map((page, index) => (
                    <View style={styles.page} key={index}>
                        {/* <OnboardPageItem page={page} /> */}
                        <ContentOnboard style={styles.containerNotch}
                            radiusNotch={120}
                            marginHorizontal={30} height={250}
                            title={page.title}
                            description={page.description} >

                        </ContentOnboard>
                        <AnimatedCircularProgress
                            size={90}
                            width={3}
                            rotation={0}
                            backgroundColor="#ffffff6a"
                            style={{
                                borderRadius: '50%',
                                height: 90,
                                width: 90,
                                position: 'absolute',
                                alignItems: 'center',
                                alignContent: 'center',
                                justifyContent: 'center',
                                bottom: 36
                            }}
                            tintColor="#F93F16"
                            fill={(activePage + 1) / pageItems.length * 100}


                        >
                            {
                                () => (
                                    <Pressable onPress={() => {
                                        if (activePage < pageItems.length-1){
                                            setActivePage(activePage + 1)
                                            pagerRef.current?.setPage(activePage + 1)
                                        }else{
                                            router.replace("/auth/register")
                                        }
                                    }}
                                        style={({ pressed }) => [
                                            {
                                                opacity: pressed ? 0.7 : 1
                                            }
                                        ]}
                                    >
                                        <LinearGradient
                                            colors={['#F6AB3B', '#F93F16']}
                                            style={{
                                                borderRadius: '50%',
                                                height: 72,
                                                width: 72,
                                                alignItems: 'center',
                                                alignContent: 'center',
                                                justifyContent: 'center',
                                            }} >
                                            <Image
                                                source={Images.IconArrowRight}
                                                width={24} height={24}
                                                resizeMode="center"
                                            />
                                        </LinearGradient>
                                    </Pressable>
                                )
                            }
                        </AnimatedCircularProgress>


                    </View>
                ))}
            </PagerView>

        </View >
    )
}