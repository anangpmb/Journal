import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, useColorScheme, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  useEffect(() => {
    async function prepare() {
      try {
        // Simulate a delay (e.g., fetching data, initializing state)
        console.log("Preparing app...");
        await new Promise(resolve => setTimeout(resolve, 3000)); // Delay for 3 seconds
        console.log("After 3 second...");
      } catch (e) {
        console.warn(e);
      } finally {
        router.replace("/onboard");
        console.log("navigate")
      }
    }

    prepare();
  }, []);


  return (
    <View
      style={{
        backgroundColor: theme.background,
        flex: 1,
        alignItems: "center",
      }}

    >
      <Image source={Images.ImgSplash} width={100} height={100} style={{
        marginTop: window.innerHeight * 1 / 3,
      }} resizeMode="center"/>

      <View style={{
        width : '100%',
        height : 250,
        position : "absolute",
        bottom : "23%",
        backgroundColor : theme.accent,
        borderTopLeftRadius : '100%',
        borderTopRightRadius : '100%',
      }}/>
      <Image source={Images.ImgSplashProduct} style={{
        width: '100%',
        position: "absolute",
        bottom: 0
      }} />
      
    </View>
  );
}
