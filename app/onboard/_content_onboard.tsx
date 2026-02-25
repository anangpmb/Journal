import { Colors } from "@/utils/constants/colors";
import { Stagger } from "@animatereactnative/stagger";
import { BackdropBlur, Canvas, CornerPathEffect, Fill, Group, Mask, Oval, Path, Rect, Skia, useFont } from "@shopify/react-native-skia";
import { useMemo } from "react";
import { StyleProp, Text, useWindowDimensions, View, ViewStyle } from "react-native";

export default function ContentOnboard(
    { radiusNotch = 90, style, marginHorizontal = 30, height, title, description }: {
        radiusNotch?: number,
        style?: StyleProp<ViewStyle>,
        marginHorizontal: number,
        height: number,
        title: string,
        description: string,

    }
) {
    // 1. Create the path using your coordinates
    const { width } = useWindowDimensions();
    const notchWidth = 120;
    const notchDepth = radiusNotch / 2;
    const radius = radiusNotch;
    const centerX = width / 2;
    const font = useFont(require("../../assets/fonts/Baloo2-Medium.ttf"), 24);
    const path = useMemo(() => {
        const p = Skia.Path.Make();
        const radius = radiusNotch;

        const notchLeft = centerX;
        const notchRight = centerX;


        p.moveTo(marginHorizontal, 0);                 // Top Left
        p.lineTo(width - marginHorizontal, 0);             // Top Right
        p.lineTo(width - marginHorizontal, height);        // Bottom Right

        // p.lineTo(notchRight, height); 
        // p.lineTo(notchRight, height-130);  
        // p.lineTo(notchLeft, height-130);  
        // Right side of notch
        p.lineTo(notchLeft, height);    // Out of the notch (bottom left of notch)
        p.lineTo(marginHorizontal, height);            // Bottom Left
        p.close();

        return p;
    }, [width]);

    return (
        <View style={{
            width: '100%',
            position: 'absolute',
            bottom: 0,
            height: 300,
            marginHorizontal: 32
        }}>
            <Canvas style={[{ flex: 1, width: '100%', }, style]}>
                <Mask
                    mode="luminance"
                    clip={true}
                    mask={
                        <Group>
                            <Path
                                path={path}
                                color="white"
                                style="fill"
                            >

                                <Oval x={width / 2 - (radius / 2)} y={height - (radius / 2 - 20)} width={radius} height={radius} color="black" />

                                {/* 2. This creates the border radius for EVERY corner */}
                                <CornerPathEffect r={30} />

                            </Path>

                        </Group>
                    }>
                    <Rect x={0} y={0} width={width} height={height} color="#fdfdfd97" >
                    </Rect>
                </Mask>
                <BackdropBlur blur={2} clip={{ x: 0, y: 0, width: width, height: height }}>
                    <Fill color="rgba(255, 255, 255, 0.39)" blendMode={'srcIn'} />
                </BackdropBlur>
            </Canvas >
            <Stagger
                key={title}
                initialEnteringDelay={1000}
                duration={500}>
                <Text style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    top: -18,
                    fontFamily: 'Baloo2',
                    marginHorizontal: marginHorizontal,
                    textAlign: 'center',
                    color: 'white'
                }}>{title}</Text>

                <Text style={{
                    fontSize: 16,
                    fontWeight: '400',
                    top: -15,
                    fontFamily: 'Baloo2',
                    marginHorizontal: marginHorizontal + 16,
                    textAlign: 'center',
                    color: Colors.captionOnBackground,
                }}>{description}</Text>
            </Stagger>
        </View>
    );
}