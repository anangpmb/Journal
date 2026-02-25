import BackButton from "@/utils/components/back_button"
import { appStyle } from "@/utils/theme/app_theme"
import { FlatList, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface TermItem {
    title: string
    description: string
}

export default function TermService() {
    return (
        <View style={appStyle.backgroundColored}>
            <SafeAreaView
                style={[appStyle.safeArea]}
                edges={['top', 'left', 'right']}>

                <BackButton />

                <FlatList
                    data={TERMS_DATA}
                    renderItem={termComponentItem} 
                    contentContainerStyle={{
                        marginHorizontal : 12,
                        marginTop : 24
                    }}
                    keyExtractor={(item) => item.title}
                    />

            </SafeAreaView>
        </View>
    )
}

const termComponentItem = ({ item, index }: { item: TermItem, index: number }) => (
    <View>
        <Text style={
            [
                appStyle.titlePage,
                {
                    marginVertical: 8,
                    textAlign: "left",
                    fontSize: 18,
                    fontWeight: '800',
                    fontFamily: 'Baloo2-Bold',
                }

            ]
        }>{(index + 1)}. {item.title}</Text>
        <Text
            style={[
                appStyle.titlePage,
                {
                    marginTop: 8,
                    marginBottom: 32,
                    textAlign: "left",
                    fontSize: 14,
                    fontWeight: '400'
                }
            ]}>{item.description}</Text>
    </View>
);

const TERMS_DATA: TermItem[] = [
    {
        title: "YOUR AGREEMENT",
        description: "By using this Site, you agree to be bound by, and to comply with, these Terms and Conditions. If you do not agree to these Terms and Conditions, please do not use this site." +
            "\n\nPLEASE NOTE: We reserve the right, at our sole discretion, to change, modify or otherwise alter these Terms and Conditions at any time. Unless otherwise indicated, amendments will become effective immediately. Please review these Terms and Conditions periodically. Your continued use of the Site following the posting of changes and/or modifications will constitute your acceptance of the revised Terms and Conditions and the reasonableness of these standards for notice of changes. For your information, this page was last updated as of the date at the top of these terms and conditions.",
    },
    {
        title: "PRIVACY",
        description: "Please review our Privacy Policy, which also governs your visit to this Site, to understand our practices.",
    },
    {
        title: "LINKED SITES",
        description: "This Site may contain links to other independent third-party Web sites (\"Linked Sites\"). provided solely as a convenience to our visitors.",
    }
];

